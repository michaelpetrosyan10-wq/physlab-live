"use client";

import { Header } from "@/components/ui/header";
import type { CoursePart } from "@/lib/practice/course";
import { Room } from "./frame";
import { Worksheet } from "./worksheet";

/** The choice stands in its room. A finished sheet needs the whole width, and nothing around it when it is printed. */
export function WorksheetPage({ parts }: { parts: CoursePart[] }) {
  return <Worksheet parts={parts} frame={(inside) => <Room room="worksheet">{inside}</Room>} head={<div className="no-print overflow-hidden"><Header nav /></div>} />;
}
