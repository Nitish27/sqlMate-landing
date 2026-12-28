"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { downloads, getDownloadsFromManifest, type Downloads } from "../downloads";
import { detectPlatform, type Platform } from "../platform";

// One request per page, shared by every download button on it.
let request: Promise<Downloads> | null = null;

function loadDownloads(): Promise<Downloads> {
  request ??= fetch(`/downloads/website-downloads.json?t=${Date.now()}`, { cache: "no-store" })
    .then((response) => (response.ok ? response.json() : null))
    .then((manifest: unknown) => getDownloadsFromManifest(manifest, downloads))
    // The GitHub release links keep working if the manifest on sqlmate.io cannot be read.
    .catch(() => downloads);
  return request;
}

/** The checked-in release first, then the live manifest once it has loaded. Never throws. */
export function useDownloads(): Downloads {
  const [current, setCurrent] = useState(downloads);
  useEffect(() => {
    let active = true;
    void loadDownloads().then((result) => {
      if (active) setCurrent(result);
    });
    return () => {
      active = false;
    };
  }, []);
  return current;
}

const neverChanges = () => () => {};
const clientPlatform = () =>
  detectPlatform(navigator.userAgent, (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform);

/** "macos" while rendering on the server and hydrating, then the visitor's platform. */
export function usePlatform(): Platform {
  return useSyncExternalStore(neverChanges, clientPlatform, () => "macos");
}
