import { apiError } from "@/lib/store";
// P1 grounded assistant — intentionally disabled (spec §7). Core search works without it.
export async function POST() { return apiError(501, "not_enabled", "Ask HowDoI is not enabled in this release. Use search instead."); }
