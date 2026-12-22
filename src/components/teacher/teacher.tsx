"use client";

import { Copy, ExternalLink, Send, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LinkBadge } from "@/components/room/link-badge";
import { Button, buttonClass, Notice } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import {
  defaultConfig, getRoomService, isDemoMode,
  type LinkStatus, type RoomConfig, type RoomState, type Student,
} from "@/lib/rooms";
import { defaultParams, isModuleId } from "@/lib/lab/modules";
import { runSampleStudents } from "@/lib/rooms/sample-students";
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
    <div className="flex min-h-dvh flex-col">
      <Header nav={!code}>
        <div className={code ? "ml-auto flex items-center gap-4" : "hidden"}>
          {code && <LinkBadge link={link} />}
          {code && <Button onClick={end} disabled={busy}>End room</Button>}
        </div>
      </Header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 lg:px-6">
        {error && <div className="mb-4"><Notice tone="danger">{error}</Notice></div>}
        {isDemoMode && (
          <div className="mb-4">
            <Notice>
              Demo mode: rooms work between tabs of this browser only. Add Supabase keys to reach student Chromebooks.
            </Notice>
          </div>
        )}
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0 space-y-6">
            {code === undefined ? null : code ? (
              <>
                <RoomCode code={code} samples={samples} onSamples={() => setSamples(true)} />
                {room && <Telemetry room={room} students={students} onRemove={removeStudent} />}
              </>
            ) : (
              <div className="py-6 lg:py-14">
                <h1 className="text-balance text-4xl font-semibold tracking-tight">Host a live lab</h1>
                <p className="mt-3 max-w-lg text-pretty text-lg text-muted">
                  Create a room and put the 6-digit code on the board. Students join with a nickname, and their
                  predictions show up here as they lock them in.
                </p>
                <Button variant="primary" className="mt-6 min-h-12 px-6 text-base" onClick={create} disabled={busy}>
                  {busy ? "Creating room" : "Create live room"}
                </Button>
                <p className="mt-3 text-sm text-muted">No account needed. The room stays with this browser and closes after 12 hours.
                </p>
              </div>
            )}
          </div>

          <section aria-labelledby="setup-heading" className="rounded-lg border border-line bg-surface lg:sticky lg:top-6">
            <h2 id="setup-heading" className="px-4 pt-4 text-lg font-semibold tracking-tight">Student setup</h2>
            <div className="p-4 lg:max-h-[calc(100dvh-15rem)] lg:overflow-y-auto">
              <SetupPanel config={draft} onChange={setDraft} />
            </div>
            {code && (
              <div className="border-t border-line p-4">
                <Button variant="primary" className="min-h-11 w-full" onClick={send} disabled={busy || !room}>
                  <Send className="size-4" aria-hidden /> {pending ? "Send to class" : "Send again to restart"}
                </Button>
                <p className="mt-2 text-[13px] text-muted">
                  {pending
                    ? "Students still have the previous setup."
                    : "Students have this setup. Sending again clears their predictions."}
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

function RoomCode({ code, samples, onSamples }: { code: string; samples: boolean; onSamples: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/lab/${code}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2_000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <section aria-label="Room code" className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div>
        <h1 className="text-muted">
          Join at <span className="font-medium text-ink">{window.location.host}</span> with code
        </h1>
        <p className="text-6xl font-semibold leading-tight tabular-nums tracking-tight sm:text-7xl" aria-label={code.split("").join(" ")}>
          {code.slice(0, 3)}<span className="inline-block w-[0.2em]" />{code.slice(3)}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {isDemoMode && (
          <>
            <Button onClick={onSamples} disabled={samples}>
              <Users className="size-4" aria-hidden /> Add sample students
            </Button>
            <a href={url} target="_blank" rel="noopener" className={buttonClass()}>
              <ExternalLink className="size-4" aria-hidden /> Open a student tab
            </a>
          </>
        )}
        <Button onClick={copy}>
          <Copy className="size-4" aria-hidden /> {copied ? "Copied" : "Copy link"}
        </Button>
      </div>
    </section>
  );
}
