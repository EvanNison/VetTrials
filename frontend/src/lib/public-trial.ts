import { cache } from "react";
import { serverApiUrl } from "@/lib/site";
import type { Trial } from "@/types";

export const getPublicTrial = cache(async (id: string): Promise<Trial | null> => {
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2_147_483_647) return null;

  // Recheck on each request so a takedown is not shadowed by cached HTML or data.
  // React shares this lookup between the page and its metadata for the request.
  const response = await fetch(serverApiUrl(`/api/trials/${id}`), {
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });

  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Trial lookup returned HTTP ${response.status}`);

  const { data, error } = (await response.json()) as { data: Trial | null; error: string | null };
  if (error || data?.id !== Number(id) || !data.title || !data.source?.name || !Array.isArray(data.species)) {
    throw new Error("Trial lookup returned an invalid response");
  }

  return data.enrollmentStatus === "removed" ? null : data;
});
