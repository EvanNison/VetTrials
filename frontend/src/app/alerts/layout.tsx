import { PageJsonLd } from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/site";
import { publicMetadata } from "@/lib/metadata";

export const metadata = publicMetadata(
  "Clinical Trial Alerts",
  "Check the availability of email alerts for new veterinary clinical trial listings.",
  "/alerts",
);

export default function AlertsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>
    <PageJsonLd url={absoluteUrl("/alerts")} name="Clinical Trial Alerts" />
    {children}
  </>;
}
