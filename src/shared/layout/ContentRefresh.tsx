"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const channelName = "anikehai-content-updated";

export function notifyContentChange() {
    if (typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel(channelName);
    channel.postMessage("refresh");
    channel.close();
}

// The server action already refreshes the initiating admin page. Other tabs
// on this origin can refresh their server components without polling.
export function ContentRefresh() {
    const router = useRouter();
    useEffect(() => {
        if (typeof BroadcastChannel === "undefined") return;
        const channel = new BroadcastChannel(channelName);
        channel.onmessage = ({ data }) => {
            if (data === "refresh" && !location.pathname.startsWith("/admin"))
                router.refresh();
        };
        return () => channel.close();
    }, [router]);
    return null;
}
