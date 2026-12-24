"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { Lab } from "@/components/lab/lab";
import type { LabProgress } from "@/lib/lab/progress";
import { Button, buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import {
  getRoomService, isDemoMode, isRoomCode, NICKNAME_MAX,
  type LinkStatus, type RoomService, type RoomState, type SaveResult,
} from "@/lib/rooms";
import { StudentReporter } from "@/lib/rooms/reporter";
import { loadStudent, newId, storeStudent, type StudentSession } from "@/lib/rooms/session";
import { Board, Classroom } from "./classroom";
import { spaced } from "./code";
import { LinkBadge } from "./link-badge";

interface MessageProps extends Pick<ComponentProps<typeof Classroom>, "light" | "rows"> {
  title: string;
  children?: ReactNode;
}

/** One message on the classroom's board, with the class sitting in front of it. */
function Message({ title, light, rows, children }: MessageProps) {
  return (
    <div className="relative">
      <Header art />
      <Classroom light={light} rows={rows} className="min-h-dvh">
        <main className="mx-auto w-full max-w-[680px] px-4 pb-6 pt-[68px] sm:pt-20">
          <Board>
            <div className="flex min-h-56 flex-col justify-center px-4 pb-8 pt-6 sm:min-h-72 sm:px-10 sm:pb-10">
              <h1 className="text-[34px] font-extrabold tracking-[-0.01em] sm:text-5xl">{title}</h1>
              {children}
            </div>
          </Board>
        </main>
      </Classroom>
    </div>
  );
}

interface EndedProps extends MessageProps {
  text: string;
}

function Ended({ text, ...message }: EndedProps) {
  return (
    <Message {...message}>
      <p className="mt-3 max-w-[30em] text-lg sm:text-xl">{text}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className={buttonClass("primary", "btn-large max-sm:w-full")}>Enter another code</Link>
        <Link href="/#experiments" className={buttonClass("secondary", "btn-large max-sm:w-full")}>Browse experiments</Link>
      </div>
    </Message>
  );
}

const REJECTED: Record<Exclude<SaveResult, "ok">, EndedProps> = {
  closed: {
    title: "This room has ended",
    text: "Your teacher closed the room, or it has been open for 12 hours.",
    light: "evening",
    rows: "empty",
  },
  removed: {
    title: "You were removed from this room",
    text: "Talk to your teacher if you think this was a mistake.",
    rows: "free-seat",
  },
  full: {
    title: "This room is full",
    text: "A room holds up to 60 students. Let your teacher know.",
    rows: "class",
  },
};

export function StudentRoom({ code }: { code: string }) {
  const hydrated = useHydrated();
  if (!isRoomCode(code)) {
    return <Ended rows="empty" title="That code does not look right" text="Room codes are 6 digits, such as 482913." />;
  }
  return hydrated ? <Room key={code} code={code} /> : <Message rows="free-seat" title="Opening the room" />;
}

function Room({ code }: { code: string }) {
  const [service, setService] = useState<RoomService | null>(null);
  const [room, setRoom] = useState<RoomState | null>(null);
  const [gone, setGone] = useState(false);
  const [link, setLink] = useState<LinkStatus>("connecting");
  const [student, setStudent] = useState<StudentSession | null>(() => loadStudent(code));
  const [rejected, setRejected] = useState<Exclude<SaveResult, "ok"> | null>(null);

  useEffect(() => {
    let active = true;
    let stop = () => {};
    getRoomService().then(
      (loaded) => {
        if (!active) return;
        setService(loaded);
        stop = loaded.watchRoom(
          code,
          (state) => {
            if (state) setRoom(state);
            setGone(state === null);
          },
          setLink,
        );
      },
      () => active && setLink("offline"),
    );
    return () => {
      active = false;
      stop();
    };
  }, [code]);

  if (rejected) return <Ended {...REJECTED[rejected]} />;
  if (gone && room) return <Ended {...REJECTED.closed} />;
  if (gone) {
    return (
      <Ended
        rows="empty"
        title={`Room ${spaced(code)} was not found`}
        text={
          isDemoMode
            ? "This site is in demo mode, so rooms only open in the browser that created them."
            : "Check the code on the board and try again."
        }
      />
    );
  }
  if (!room || !service) {
    return (
      <Message rows="free-seat" title="Opening the room">
        {link === "offline" && <p className="mt-3 text-lg sm:text-xl">Cannot reach the room yet. Still trying.</p>}
      </Message>
    );
  }
  if (!student) {
    return (
      <Join
        code={code}
        onJoin={(nickname) => {
          const session = { id: newId(), nickname };
          storeStudent(code, session);
          setStudent(session);
        }}
      />
    );
  }
  return (
    <JoinedLab
      service={service}
      code={code}
      student={student}
      room={room}
      link={link}
      onRejected={setRejected}
    />
  );
}

function Join({ code, onJoin }: { code: string; onJoin: (nickname: string) => void }) {
  const [nickname, setNickname] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (nickname.trim()) onJoin(nickname.trim());
  };
  return (
    <Message rows="free-seat" title={`Join room ${spaced(code)}`}>
      <form onSubmit={submit} className="mt-5">
        <label htmlFor="nickname" className="text-xl font-bold">Your nickname</label>
        <p id="nickname-hint" className="mt-0.5 text-muted">
          Your teacher sees this and may show it on the board. Leave out your last name.
        </p>
        <div className="mt-4 flex gap-3 max-sm:flex-col">
          <input
            id="nickname"
            aria-describedby="nickname-hint"
            autoFocus
            autoComplete="off"
            maxLength={NICKNAME_MAX}
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="field h-14 w-full min-w-0 text-2xl font-bold"
          />
          <Button type="submit" variant="primary" className="btn-large min-h-14 sm:min-w-32" disabled={!nickname.trim()}>
            Join
          </Button>
        </div>
      </form>
    </Message>
  );
}

interface JoinedProps {
  service: RoomService;
  code: string;
  student: StudentSession;
  room: RoomState;
  link: LinkStatus;
  onRejected: (reason: Exclude<SaveResult, "ok">) => void;
}

function JoinedLab({ service, code, student, room, link, onRejected }: JoinedProps) {
  const { config, round } = room;
  const [firstRound] = useState(round);
  const [reporter] = useState(() => new StudentReporter(service, code, onRejected));
  useEffect(() => {
    reporter.start();
    return () => reporter.stop();
  }, [reporter]);

  const onProgress = useCallback(
    (progress: LabProgress) => {
      const report = { ...progress, id: student.id, nickname: student.nickname, round };
      storeStudent(code, { id: student.id, nickname: student.nickname, last: report });
      reporter.send(report);
    },
    [reporter, code, student, round],
  );

  // Only with locked settings is the old prediction certain to still apply.
  const resume = config.locked && student.last?.round === round ? student.last : undefined;

  return (
    <>
      {round !== firstRound && (
        <p
          key={round}
          role="status"
          className="notice pointer-events-none fixed left-1/2 top-3 z-40 whitespace-nowrap rounded-2xl border-2 border-white bg-plate px-5 py-3 font-display text-lg font-bold text-white"
        >
          Your teacher sent a new setup
        </p>
      )}
      <Lab
        key={round}
        initial={config}
        resume={resume}
        onProgress={onProgress}
        header={
          <Header art>
            <div className="ml-auto flex items-center gap-4">
              <LinkBadge link={link} />
              <span className="hidden max-w-64 truncate text-base md:block">
                <span className="font-bold">{student.nickname}</span> in {spaced(code)}
              </span>
            </div>
          </Header>
        }
      />
    </>
  );
}
