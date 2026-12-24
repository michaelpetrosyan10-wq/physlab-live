"use client";
import { useEffect, useState } from "react";

const known = new Map<string, Promise<unknown>>();
/** A file of this site, fetched once. Null when that failed; the next call tries again. */
function fetchFile<T>(url: string): Promise<T | null> {
  const old = known.get(url) as Promise<T | null> | undefined;
  if (old) return old;
  const file = fetch(url).then((answer) => (answer.ok ? (answer.json() as Promise<T>) : null)).catch(() => null).then((result) => {
    if (!result) known.delete(url);
    return result;
  });
  known.set(url, file);
  return file;
}

export function useFile<T>(url: string): { file: T | undefined; failed: boolean; again: () => void } {
  const [round, setRound] = useState(0);
  const [got, setGot] = useState<{ url: string; file: T | null } | null>(null);
  useEffect(() => {
    let wanted = true;
    if (url) void fetchFile<T>(url).then((file) => { if (wanted) setGot({ url, file }); });
    return () => { wanted = false; };
  }, [url, round]);
  const now = got?.url === url ? got.file : undefined;
  return { file: now ?? undefined, failed: now === null, again: () => { setGot(null); setRound(round + 1); } };
}
