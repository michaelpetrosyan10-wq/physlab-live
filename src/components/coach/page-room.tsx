"use client";

import { Suspense, useEffect } from "react";
import { CoachRoom } from "./room";
import { hostCoach } from "./way";

/** The coach as a page of its own, when its address is opened directly. */
export function CoachPage() {
  useEffect(hostCoach, []);
  // The address is only known in the browser.
  return <Suspense fallback={<div className="min-h-dvh" />}><CoachRoom /></Suspense>;
}
