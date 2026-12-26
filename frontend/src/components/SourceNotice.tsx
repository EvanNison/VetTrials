"use client";

import { useQuery } from "@tanstack/react-query";
import { getSources } from "@/lib/api";

export function SourceNotice() {
  const { data } = useQuery({
    queryKey: ["sources"],
    queryFn: getSources,
    refetchInterval: 60 * 60 * 1000,
  });
  const sources = data?.data ?? [];
  // Group by UTC date so one manual check cannot imply a full refresh.
  const dates = sources.flatMap(({ lastSuccess }) =>
    lastSuccess && Number.isFinite(Date.parse(lastSuccess))
      ? [new Date(lastSuccess).toISOString().slice(0, 10)] : []
  );
  const latest = dates.sort().at(-1);
  const count = dates.filter(date => date === latest).length;
  const day = latest && new Date(latest).toLocaleDateString("en-US", {
    dateStyle: "long", timeZone: "UTC",
  });
  return (
    <p className="mt-3 text-sm max-w-3xl">
      {day
        ? `We last checked ${count} of ${sources.length} sources successfully on ${day}.${count < sources.length ? " Other sources may be older." : ""}`
        : "Check dates may vary by source."}{" "}
      Confirm enrollment with the study team before traveling.{" "}
      <a className="text-primary underline" href="/status">See source dates</a>
    </p>
  );
}
