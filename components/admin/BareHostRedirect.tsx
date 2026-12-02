"use client";

import { useEffect } from "react";

const APEX_HOST = "bansallawyers.com.au";

/** Move an admin page opened on the bare host onto www before a form is posted. */
export function BareHostRedirect() {
  useEffect(() => {
    if (window.location.hostname !== APEX_HOST) return;
    const next = new URL(window.location.href);
    next.hostname = `www.${APEX_HOST}`;
    window.location.replace(next.toString());
  }, []);
  return null;
}
