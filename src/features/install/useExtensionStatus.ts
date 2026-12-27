"use client";

import { useSyncExternalStore } from "react";
import { CHROME_ID, EDGE_ID } from "@/shared/links";
import { currentBrowser } from "./detectBrowser";

interface Runtime {
    lastError?: unknown;
    sendMessage: (
        id: string,
        message: { type: "GET_EXTENSION_STATUS"; presenceOnly: true },
        callback: (response?: { installed?: boolean }) => void,
    ) => void;
}

interface ExtensionState {
    browser: ReturnType<typeof currentBrowser>;
    installed: boolean | null;
}

const initial: ExtensionState = { browser: null, installed: null };
let snapshot = initial;
const subscribers = new Set<() => void>();
let stop: (() => void) | undefined;

function subscribe(notify: () => void) {
    subscribers.add(notify);
    if (subscribers.size === 1) stop = listen();
    return () => {
        subscribers.delete(notify);
        if (!subscribers.size) {
            stop?.();
            stop = undefined;
            snapshot = initial;
        }
    };
}

export function useExtensionStatus() {
    return useSyncExternalStore(
        subscribe,
        () => snapshot,
        () => initial,
    );
}

function checkChromium(runtime: Runtime, id: string) {
    return new Promise<boolean>((resolve) => {
        const timer = window.setTimeout(() => resolve(false), 1500);
        try {
            runtime.sendMessage(
                id,
                { type: "GET_EXTENSION_STATUS", presenceOnly: true },
                (response) => {
                    window.clearTimeout(timer);
                    resolve(!runtime.lastError && response?.installed === true);
                },
            );
        } catch {
            window.clearTimeout(timer);
            resolve(false);
        }
    });
}

function listen() {
    const browser = currentBrowser();
    if (!browser) return;
    const firefox = browser.name === "Firefox";
    let revision = 0;
    let frame = 0;

    function update(installed: boolean) {
        if (snapshot.installed === installed) return;
        snapshot = { browser, installed };
        for (const notify of subscribers) notify();
    }

    let detected = false;
    function onInstalled() {
        detected = true;
        update(true);
    }

    async function check() {
        if (document.hidden) return;
        const current = ++revision;
        if (firefox) {
            // The content script replies synchronously and announces late injection too.
            detected = false;
            document.dispatchEvent(new Event("anikehai:check"));
            if (!detected) update(false);
            return;
        }
        const runtime = (window as Window & { chrome?: { runtime?: Runtime } })
            .chrome?.runtime;
        if (!runtime?.sendMessage) {
            update(false);
            return;
        }
        const results = await Promise.all(
            [CHROME_ID, EDGE_ID].map((id) => checkChromium(runtime, id)),
        );
        if (current === revision) update(results.includes(true));
    }

    function scheduleCheck() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(check);
    }

    if (firefox) document.addEventListener("anikehai:installed", onInstalled);
    scheduleCheck();
    window.addEventListener("focus", scheduleCheck);
    document.addEventListener("visibilitychange", scheduleCheck);
    return () => {
        revision++;
        cancelAnimationFrame(frame);
        window.removeEventListener("focus", scheduleCheck);
        document.removeEventListener("visibilitychange", scheduleCheck);
        document.removeEventListener("anikehai:installed", onInstalled);
    };
}
