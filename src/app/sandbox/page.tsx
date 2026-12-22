import type { Metadata } from "next";
import { Suspense } from "react";
import { Sandbox, SandboxFromUrl } from "@/components/lab/sandbox";

export const metadata: Metadata = {
  title: "Physics simulation sandbox",
  description:
    "Run projectile motion with air drag, block-on-a-ramp friction and spring-mass simulations with live graphs, force arrows and CSV export.",
  alternates: { canonical: "/sandbox" },
};

export default function Page() {
  // The address is only known in the browser, so the prebuilt page shows the default.
  return (
    <Suspense fallback={<Sandbox module="projectile" />}>
      <SandboxFromUrl />
    </Suspense>
  );
}
