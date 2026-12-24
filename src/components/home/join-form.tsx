"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/controls";
import { getRoomService, isDemoMode, isRoomCode } from "@/lib/rooms";

export function JoinForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isRoomCode(code)) {
      setError("Enter all 6 digits of the code.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const service = await getRoomService();
      if (await service.getRoom(code)) {
        router.push(`/lab/${code}`);
        return;
      }
      setError(
        isDemoMode
          ? "No room with that code in this browser. Demo rooms do not reach other computers."
          : "No open room has that code. Check it with your teacher.",
      );
    } catch {
      setError("Could not reach the classroom server. Check the connection and try again.");
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-2.5">
      <label htmlFor="room-code" className="mr-3 whitespace-nowrap font-display text-[23px] font-bold leading-tight max-md:w-full">
        Join a classroom
      </label>
      <input
        id="room-code"
        inputMode="numeric"
        autoComplete="off"
        placeholder="6-digit code"
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        aria-invalid={error !== null}
        aria-describedby={error ? "room-code-error" : undefined}
        className="field h-14 w-[270px] min-w-0 font-display text-[26px] font-bold tabular-nums tracking-[0.16em] placeholder:font-sans placeholder:text-lg placeholder:font-normal placeholder:tracking-normal max-md:w-0 max-md:flex-1"
      />
      <Button type="submit" variant="dark" className="btn-large min-h-14 dark:bg-ink dark:text-inverse" disabled={busy}>
        {busy ? "Joining" : "Join"}
      </Button>
      {error && <p id="room-code-error" role="alert" className="text-base leading-snug text-danger max-xl:w-full xl:max-w-72">{error}</p>}
    </form>
  );
}
