"use client";

import { useState } from "react";

const actionClassName =
  "inline-flex items-center gap-1.5 px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 transition-colors";

export function ShareTrial() {
  const [copied, setCopied] = useState(false);

  async function share() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button onClick={share} className={actionClassName}>
      {copied ? "Copied!" : "Share This Trial"}
    </button>
  );
}

export function PrintTrial() {
  return <button onClick={() => window.print()} className={actionClassName}>Print Summary</button>;
}

export function TrialCriteria({ details }: { details: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <button
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="text-sm text-secondary hover:underline"
      >
        {expanded ? "Hide" : "Show"} full criteria
      </button>
      {expanded && (
        <div className="mt-3 p-4 bg-gray-50 rounded-md text-sm whitespace-pre-wrap">
          {details}
        </div>
      )}
    </>
  );
}
