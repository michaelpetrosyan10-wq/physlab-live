import type { Metadata } from "next";
import { Believe } from "@/components/practice/believe";
import { Room } from "@/components/practice/frame";

export const metadata: Metadata = {
  title: "Do you believe it? Physics that fools everyone",
  description: "Statements about physics that sound right and are wrong, and some that sound wrong and are true. Decide first, then see it shown.",
  alternates: { canonical: "/practice/believe" },
};

export default function Page() {
  return <Room room="believe"><Believe /></Room>;
}
