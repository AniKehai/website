import type { IconType } from "react-icons";
import { LuCirclePlay, LuEye, LuWaves } from "react-icons/lu";
/** Icons are looked up by site key so `Site` stays serializable for client components. */
export const SITE_ICONS: Record<string, IconType> = {
    aniwave: LuWaves,
    aniwatch: LuCirclePlay,
    voiranime: LuEye,
};
