"use client";

import Clarity from "@microsoft/clarity";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim() ?? "";

/** Paths where session replay should not run. */
const EXCLUDED_PREFIXES = [
  "/admin",
  "/contact",
  "/book-an-appointment",
] as const;

function isExcludedPath(pathname: string) {
  return EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function afterPageReady(callback: () => void) {
  let idleId = 0;
  let timeoutId = 0;
  let cancelled = false;

  const run = () => {
    if (cancelled) return;
    callback();
  };

  const schedule = () => {
    if (cancelled) return;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(run, { timeout: 4000 });
      return;
    }
    timeoutId = window.setTimeout(run, 1);
  };

  if (document.readyState === "complete") {
    schedule();
  } else {
    window.addEventListener("load", schedule, { once: true });
  }

  return () => {
    cancelled = true;
    window.removeEventListener("load", schedule);
    if (idleId && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(idleId);
    }
    if (timeoutId) window.clearTimeout(timeoutId);
  };
}

export function MicrosoftClarity() {
  const pathname = usePathname();
  const initialized = useRef(false);

  useEffect(() => {
    if (!projectId || isExcludedPath(pathname) || initialized.current) return;

    return afterPageReady(() => {
      if (initialized.current || isExcludedPath(window.location.pathname)) return;
      Clarity.init(projectId);
      initialized.current = true;
    });
  }, [pathname]);

  return null;
}
