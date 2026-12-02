import type { Metadata } from "next";

const alertsEnabled = process.env.NEXT_PUBLIC_ENABLE_EMAIL_ALERTS === "true";

export const metadata: Metadata = {
  title: alertsEnabled ? "Clinical Trial Alerts" : "Email Alerts Are Paused",
  description: alertsEnabled
    ? "Get notified when new veterinary clinical trials match your interests."
    : "Email alerts are currently paused. Search veterinary clinical trial listings and confirm availability with the institution.",
  alternates: { canonical: "/alerts" },
};

export default function AlertsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
