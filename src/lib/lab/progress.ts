import type { StudentReport } from "@/lib/rooms";

export type LabProgress = Pick<StudentReport, "status" | "module" | "prediction" | "hypothesis" | "actual">;
