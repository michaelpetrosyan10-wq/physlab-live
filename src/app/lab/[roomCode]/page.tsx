import type { Metadata } from "next";
import { StudentRoom } from "@/components/room/student-room";

export const metadata: Metadata = {
  title: "Classroom lab",
  // Rooms are temporary and only for the class that has the code.
  robots: { index: false },
};

export default async function Page({ params }: PageProps<"/lab/[roomCode]">) {
  const { roomCode } = await params;
  return <StudentRoom code={roomCode} />;
}
