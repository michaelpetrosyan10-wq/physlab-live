"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Lab, type LabProgress } from "@/components/lab/lab";
import { Button, buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import {
  getRoomService, isDemoMode, isRoomCode, NICKNAME_MAX,
  type LinkStatus, type RoomService, type RoomState, type SaveResult,
} from "@/lib/rooms";
import { StudentReporter } from "@/lib/rooms/reporter";
import { loadStudent, newId, storeStudent, type StudentSession } from "@/lib/rooms/session";
import { LinkBadge } from "./link-badge";

function Message({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 pb-24">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {children}
      </main>
    </div>
  );
}

function Ended({ title, text }: { title: string; text: string }) {
  return (
    <Message title={title}>
      <p className="mt-2 text-muted">{text}</p>
      <div className="mt-6 flex gap-2">
        <Link href="/" className={buttonClass("primary")}>Enter another code</Link>
        <Link href="/sandbox" className={buttonClass()}>Open the sandbox</Link>
      </div>
    </Message>
  );
}

const REJECTED: Record<Exclude<SaveResult, "ok">, [title: string, text: string]> = {
  closed: ["This room has ended", "Your teacher closed the room, or it has been open for 12 hours."],
  removed: ["You were removed from this room", "Talk to your teacher if you think this was a mistake."],
  full: ["This room is full", "A room holds up to 60 students. Let your teacher know."],
};

export function StudentRoom({ code }: { code: string }) {
  const hydrated = useHydrated();
  if (!isRoomCode(code)) {
    return <Ended title="That code does not look right" text="Room codes are 6 digits, such as 482913." />;
  }
  return hydrated ? <Room key={code} code={code} /> : <Message title="Opening the room" />;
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

  if (rejected) return <Ended title={REJECTED[rejected][0]} text={REJECTED[rejected][1]} />;
  if (gone && room) return <Ended title={REJECTED.closed[0]} text={REJECTED.closed[1]} />;
  if (gone) {
    return (
      <Ended
        title={`Room ${code} was not found`}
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
      <Message title="Opening the room">
        {link === "offline" && <p className="mt-2 text-muted">Cannot reach the room yet. Still trying.</p>}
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
    <Message title={`Join room ${code}`}>
      <form onSubmit={submit} className="mt-6">
        <label htmlFor="nickname" className="font-medium">Your nickname</label>
        <p id="nickname-hint" className="text-sm text-muted">
          Your teacher sees this and may show it on the board. Leave out your last name.
        </p>
        <input
          id="nickname"
          aria-describedby="nickname-hint"
          autoFocus
          autoComplete="off"
          maxLength={NICKNAME_MAX}
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          className="mt-3 h-12 w-full rounded-md border border-line-strong bg-surface px-3 text-lg"
        />
        <Button type="submit" variant="primary" className="mt-3 min-h-12 w-full text-base" disabled={!nickname.trim()}>
          Join
        </Button>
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
          className="notice pointer-events-none fixed left-1/2 top-16 z-40 rounded-md bg-ink px-4 py-2 text-sm font-medium text-page shadow-lg"
        >
          Your teacher sent a new setup
        </p>
      )}
      <Lab
        key={round}
        initial={config}
        resume={resume}
        onProgress={onProgress}
        header={(tabs) => (
          <Header>
            <div className="order-last w-full sm:order-none sm:mx-auto sm:w-auto">{tabs}</div>
            <div className="ml-auto flex items-center gap-4 sm:ml-0">
              <LinkBadge link={link} />
              <span className="hidden max-w-40 truncate text-sm md:block">
                <span className="font-medium">{student.nickname}</span>
                <span className="text-muted"> in {code}</span>
              </span>
            </div>
          </Header>
        )}
      />
    </>
  );
}
