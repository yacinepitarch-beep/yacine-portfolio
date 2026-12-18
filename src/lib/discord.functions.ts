import { createServerFn } from "@tanstack/react-start";

import { discordUserId } from "./site-content";

// Looks up the owner's current Discord profile picture so the site follows it.
// Returns null when no Discord ID is set or the lookup fails; the page then
// shows the saved fallback picture.
export const getDiscordAvatar = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ url: string | null }> => {
    const id = discordUserId;
    if (!/^\d{17,20}$/.test(id)) return { url: null };
    try {
      const res = await fetch(`https://japi.rest/discord/v1/user/${id}`, {
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) return { url: null };
      const body = (await res.json()) as { data?: { avatar?: unknown } };
      const hash = body.data?.avatar;
      if (typeof hash !== "string" || !/^[a-z0-9_]+$/i.test(hash)) return { url: null };
      const ext = hash.startsWith("a_") ? "gif" : "png";
      return { url: `https://cdn.discordapp.com/avatars/${id}/${hash}.${ext}?size=512` };
    } catch (error) {
      console.error("Discord avatar lookup failed", error);
      return { url: null };
    }
  },
);
