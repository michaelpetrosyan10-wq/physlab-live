"use client";

import { ExternalLink, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Board, ChalkDoodles, Classroom } from "@/components/room/classroom";
import { LinkBadge } from "@/components/room/link-badge";
import { Button, buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import {
  defaultConfig, getRoomService, isDemoMode,
  type LinkStatus, type RoomConfig, type RoomState, type Student,
} from "@/lib/rooms";
import { defaultParams, isModuleId } from "@/lib/lab/modules";
import { runSampleStudents } from "@/lib/rooms/sample-students";
import { FrontRow } from "./front-row";
import { RoomCode } from "./room-code";
import { SetupPanel } from "./setup-panel";
import { Telemetry } from "./telemetry";

const NETWORK_ERROR = "Could not reach the classroom server. Check the connection and try again.";

export function Teacher() {
  /** Undefined until we know whether this browser already has a room open. */
  const [code, setCode] = useState<string | null | undefined>(undefined);
  const [room, setRoom] = useState<RoomState | null>(null);
  const [draft, setDraft] = useState<RoomConfig>(defaultConfig);
  const [students, setStudents] = useState<Student[]>([]);
  const [link, setLink] = useState<LinkStatus>("connecting");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [samples, setSamples] = useState(false);

  const leave = (message: string | null) => {
    setCode(null);
    setRoom(null);
    setStudents([]);
    setSamples(false);
    setError(message);
  };

  // Pick up a room left open, for example after a refresh.
  useEffect(() => {
    let active = true;
    getRoomService()
      .then((service) => service.myRoom())
      .then(
        (open) => {
          if (!active) return;
          setCode(open);
          // Arriving from an experiment page picks that experiment.
          const wanted = new URLSearchParams(window.location.search).get("module");
          if (!open && isModuleId(wanted)) setDraft({ ...defaultConfig(), module: wanted, params: defaultParams(wanted) });
        },
        () => {
          if (!active) return;
          setCode(null);
          setError(NETWORK_ERROR);
        },
      );
    return () => {
      active = false;
    };
  }, []);

  // Watching the room also restores it after a refresh and notices when it expires.
  const seenRound = useRef(0);
  useEffect(() => {
    if (!code) return;
    let active = true;
    let stops: (() => void)[] = [];
    seenRound.current = 0;
    getRoomService().then(
      (service) => {
        if (!active) return;
        stops = [
          service.watchRoom(
            code,
            (state) => {
              if (!state) {
                leave("That room has ended. Create a new one to continue.");
                return;
              }
              // A slow read must not undo a newer setup that was just sent.
              if (state.round < seenRound.current) return;
              if (seenRound.current === 0) setDraft(state.config);
              seenRound.current = state.round;
              setRoom(state);
            },
            () => {},
          ),
          service.watchStudents(code, setStudents, setLink),
        ];
      },
      () => active && setError(NETWORK_ERROR),
    );
    return () => {
      active = false;
      stops.forEach((stop) => stop());
    };
  }, [code]);

  useEffect(() => {
    if (!samples || !code || !room) return;
    let stop = () => {};
    let active = true;
    void getRoomService().then((service) => {
      if (active) stop = runSampleStudents(service, code, room);
    });
    return () => {
      active = false;
      stop();
    };
  }, [samples, code, room]);

  /** Runs one request at a time and turns failures into a message. */
  const attempt = async (work: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await work();
    } catch {
      setError(NETWORK_ERROR);
    }
    setBusy(false);
  };

  const create = () =>
    attempt(async () => {
      const service = await getRoomService();
      setCode(await service.createRoom(draft));
    });

  const send = () =>
    attempt(async () => {
      if (!code) return;
      const service = await getRoomService();
      const state = await service.sendConfig(code, draft);
      if (!state) return leave("That room has ended. Create a new one to continue.");
      seenRound.current = state.round;
      setRoom(state);
    });

  const end = () => {
    if (!code || !window.confirm("End this room? Students will be disconnected and results deleted.")) return;
    void attempt(async () => {
      await (await getRoomService()).closeRoom(code);
      leave(null);
    });
  };

  const removeStudent = (student: Student) => {
    if (!code || !window.confirm(`Remove ${student.nickname} from the room?`)) return;
    void attempt(async () => {
      await (await getRoomService()).removeStudent(code, student.id);
      setStudents((all) => all.filter((s) => s.id !== student.id));
    });
  };

  const pending = room !== null && JSON.stringify(draft) !== JSON.stringify(room.config);

  return (
    <div className="relative min-h-dvh bg-page lg:grid lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="absolute inset-x-0 top-0 z-20 lg:right-[400px]">
        <Header art nav={!code}>
          {code && (
            <div className="ml-auto flex items-center gap-4">
              <LinkBadge link={link} />
              <Button onClick={end} disabled={busy}>End room</Button>
            </div>
          )}
        </Header>
      </div>

      <main className="contents">
        <div className="flex min-w-0 flex-col">
          {code ? (
            <Classroom wall="bare">
              <div className="px-4 pt-[62px] sm:px-7 sm:pt-[66px]">
                <Board><RoomCode code={code} /></Board>
              </div>
              <FrontRow joined={students.length} />
            </Classroom>
          ) : (
            <Classroom rows="class" className="min-h-[620px] flex-1 max-lg:min-h-[640px]">
              <div className="mx-auto w-full max-w-[750px] px-4 pb-5 pt-[66px] sm:px-7 lg:pt-[clamp(66px,11svh,130px)]">
                <Board>
                  <div className="min-h-[330px] px-5 pb-8 pt-7 sm:px-8">
                    {code === null && <Welcome error={error} busy={busy} onCreate={create} />}
                  </div>
                </Board>
              </div>
            </Classroom>
          )}
          {code && error && <p role="alert" className="bg-danger-soft px-4 py-3 text-lg text-danger sm:px-7 lg:hidden">{error}</p>}
          {code && room && <Telemetry room={room} students={students} onRemove={removeStudent} />}
          {isDemoMode && <DemoBar code={code ?? null} samples={samples} onSamples={() => setSamples(true)} />}
        </div>

        <SetupPanel
          config={draft}
          onChange={setDraft}
          sending={code ? { pending, disabled: busy || !room, error, onSend: send } : undefined}
        />
      </main>
    </div>
  );
}

/** Written on the board before there is a room. */
function Welcome({ error, busy, onCreate }: { error: string | null; busy: boolean; onCreate: () => void }) {
  return (
    <>
      <h1 className="text-[44px] font-extrabold leading-none tracking-[-0.015em] sm:text-[64px]">Host a live lab</h1>
      <p className="mt-4 max-w-[31em] text-lg sm:text-xl">
        Create a room and put the 6-digit code on the board. Students join with a nickname, and their predictions show
        up here as they lock them in.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button variant="primary" className="btn-large min-h-14 text-xl" onClick={onCreate} disabled={busy}>
          {busy ? "Creating room" : "Create live room"}
        </Button>
        <ChalkDoodles className="h-20 max-sm:hidden" />
      </div>
      {error && <p role="alert" className="mt-4 text-lg font-semibold text-danger">{error}</p>}
      <p className="mt-4 text-muted">No account needed. The room stays with this browser and closes after 12 hours.</p>
      <p className="text-lg">On paper instead? <Link href="/practice/worksheet" prefetch={false} className="inline-flex min-h-11 items-center font-bold underline underline-offset-2">Print a worksheet</Link></p>
    </>
  );
}

interface DemoBarProps {
  code: string | null;
  samples: boolean;
  onSamples: () => void;
}

/** Only shown without a server, to try rooms out in one browser. */
function DemoBar({ code, samples, onSamples }: DemoBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 bg-raised px-4 py-3 text-base text-ink sm:px-7">
      <p className="min-w-60 flex-1 leading-snug">
        Demo mode: rooms work between tabs of this browser only. Add Supabase keys to reach student Chromebooks.
      </p>
      {code && (
        <div className="flex flex-wrap gap-2.5">
          <Button onClick={onSamples} disabled={samples}>
            <Users className="size-5" aria-hidden /> Add sample students
          </Button>
          <a href={`/lab/${code}`} target="_blank" rel="noopener" className={buttonClass()}>
            <ExternalLink className="size-5" aria-hidden /> Open a student tab
          </a>
        </div>
      )}
    </div>
  );
}
