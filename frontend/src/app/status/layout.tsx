import { PageJsonLd } from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/site";
import { publicMetadata } from "@/lib/metadata";

export const metadata = publicMetadata(
  "Data Source Status",
  "See the veterinary institutions covered by VetTrials and when their listings were last verified.",
  "/status",
);

export default function StatusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>
    <PageJsonLd url={absoluteUrl("/status")} name="Data Source Status" />
    {children}
  </>;
}
