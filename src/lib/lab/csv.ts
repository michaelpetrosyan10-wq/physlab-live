import type { Frame } from "@/lib/physics";

type Columns = [header: string, value: (f: Frame) => number][];

const COLUMNS: Columns = [
  ["t (s)", (f) => f.t],
  ["x (m)", (f) => f.x],
  ["y (m)", (f) => f.y],
  ["vx (m/s)", (f) => f.vx],
  ["vy (m/s)", (f) => f.vy],
  ["KE (J)", (f) => f.ke],
  ["PE (J)", (f) => f.pe],
  ["Thermal (J)", (f) => f.thermal],
  ["Work by applied force (J)", (f) => f.work],
];

/** Six decimals, trimmed, so spreadsheets read every cell as a number. */
const cell = (value: number): string => {
  const text = String(Number(value.toFixed(6)));
  return text === "-0" ? "0" : text;
};

export function toCsv(frames: readonly Frame[], columns: Columns = COLUMNS): string {
  const rows = frames.map((frame) => columns.map(([, value]) => cell(value(frame))).join(","));
  return [columns.map(([header]) => header).join(","), ...rows].join("\r\n") + "\r\n";
}

export function downloadCsv(filename: string, csv: string): void {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  // Some browsers start the download after the click returns.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
