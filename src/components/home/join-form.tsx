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
    <form onSubmit={submit} noValidate>
      <label htmlFor="room-code" className="font-medium">Join a classroom</label>
      <div className="mt-2 flex gap-2">
        <input
          id="room-code"
          inputMode="numeric"
          autoComplete="off"
          placeholder="6-digit code"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          aria-invalid={error !== null}
          aria-describedby={error ? "room-code-error" : undefined}
          className="h-12 w-full min-w-0 rounded-md border border-line-strong bg-surface px-3 text-xl font-medium tabular-nums tracking-[0.12em] placeholder:text-base placeholder:font-normal placeholder:tracking-normal placeholder:text-muted aria-invalid:border-danger"
        />
        <Button type="submit" variant="primary" className="min-h-12 px-6 text-base" disabled={busy}>
          {busy ? "Joining" : "Join"}
        </Button>
      </div>
      {error && <p id="room-code-error" role="alert" className="mt-2 text-sm text-danger">{error}</p>}
    </form>
  );
}
