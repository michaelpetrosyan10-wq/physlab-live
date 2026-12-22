import type { Metadata } from "next";
import { Teacher } from "@/components/teacher/teacher";

export const metadata: Metadata = {
  title: "Host a live physics lab",
  description:
    "Create a room, share a 6-digit code and watch your students' predictions and percent errors arrive live. No accounts needed.",
  alternates: { canonical: "/teacher" },
};

export default function Page() {
  return <Teacher />;
}
