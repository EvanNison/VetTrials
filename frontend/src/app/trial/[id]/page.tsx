import { StatusBadge } from "@/components/StatusBadge";
import { SpeciesList } from "@/components/SpeciesIcon";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { publicMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";
import { getPublicTrial } from "@/lib/public-trial";
import { PrintTrial, ShareTrial, TrialCriteria } from "./TrialActions";

const CATEGORY_LABELS: Record<string, string> = {
  oncology: "Oncology", cardiology: "Cardiology", neurology: "Neurology",
  orthopedic: "Orthopedic", dermatology: "Dermatology",
  gastroenterology: "Gastroenterology", ophthalmology: "Ophthalmology",
  behavioral: "Behavioral", endocrine: "Endocrine",
  infectious_disease: "Infectious Disease", nephrology: "Nephrology",
  urology: "Urology", emergency: "Emergency", nutrition: "Nutrition",
  pain_management: "Pain Management", dentistry: "Dentistry",
  internal_medicine: "Internal Medicine", surgery: "Surgery",
  reproduction: "Reproduction", respiratory: "Respiratory",
  hematology: "Hematology", immunology: "Immunology", other: "Other",
};

const FINANCIAL_LABELS: Record<string, string> = {
  fully_funded: "Fully Funded", partially_funded: "Partially Funded",
  owner_costs: "Owner Costs", unknown: "Unknown",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  });
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const trial = await getPublicTrial(id);
  if (!trial) notFound();

  const scope = trial.conditionSpecific?.trim() || trial.species.join(", ");
  const details = [trial.source.name, scope].filter(Boolean).join(" · ");
  const summary = trial.eligibilitySummary?.trim().replace(/\s+/g, " ");
  const clip = (text: string, length: number) =>
    text.length > length ? `${text.slice(0, length - 1).trimEnd()}…` : text;
  const context = clip(details, 60);
  const headline = clip(trial.title, 154 - context.length);
  const description = summary
    ? clip(`${headline} | ${context}. ${summary}`, 160)
    : `${headline} | ${context}.`;

  return {
    ...publicMetadata(trial.title, description, `/trial/${trial.id}`),
    ...(trial.isActive ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function TrialDetailPage({ params }: Props) {
  const { id } = await params;
  const trial = await getPublicTrial(id);
  if (!trial) notFound();

  const location = [trial.locationCity, trial.locationState].filter(Boolean).join(", ");
  const category = CATEGORY_LABELS[trial.conditionCategory] || trial.conditionCategory;
  const financial = trial.financialInfo ? FINANCIAL_LABELS[trial.financialInfo] || trial.financialInfo : null;

  const canonical = absoluteUrl(`/trial/${trial.id}`);
  const source = trial.sourceUrl?.startsWith("http") ? trial.sourceUrl : trial.source.url;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "VetTrials", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: trial.title, item: canonical },
            ],
          },
          {
            "@type": "WebPage",
            "@id": canonical,
            url: canonical,
            name: trial.title,
            inLanguage: "en",
            ...(source ? { citation: source } : {}),
            mainEntity: {
              "@type": "Thing",
              additionalType: "Veterinary clinical trial",
              name: trial.title,
            },
          },
        ],
      }} />
      <a href="/" className="text-secondary hover:underline text-sm mb-6 inline-block">
        &larr; Back to results
      </a>

      <div className="bg-surface rounded-lg border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="mb-3">
            <StatusBadge status={trial.enrollmentStatus} />
          </div>
          <h1 className="text-2xl font-bold text-text mb-2">{trial.title}</h1>
          <p className="text-muted">
            {trial.source.name}
            {location && <> &middot; {location}</>}
          </p>
        </div>

        {/* Quick info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 border-b border-gray-100 bg-gray-50/50">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
              Species
            </p>
            <SpeciesList species={trial.species} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
              Condition
            </p>
            <p className="text-sm font-medium">{category}</p>
            {trial.conditionSpecific && (
              <p className="text-sm text-muted capitalize">
                {trial.conditionSpecific}
              </p>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
              Funding
            </p>
            <p className="text-sm font-medium">{financial || "Not specified"}</p>
          </div>
        </div>

        {/* Eligibility */}
        {(trial.eligibilitySummary || trial.eligibilityDetails) && (
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">
              Eligibility
            </h2>
            {trial.eligibilitySummary && (
              <p className="text-sm leading-relaxed mb-3">
                {trial.eligibilitySummary}
              </p>
            )}
            {trial.eligibilityDetails && <TrialCriteria details={trial.eligibilityDetails} />}
          </div>
        )}

        {/* Contact */}
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">
            Contact
          </h2>
          <div className="space-y-2 text-sm">
            {trial.principalInvestigator && (
              <p>
                <span className="text-muted">PI:</span>{" "}
                {trial.principalInvestigator}
              </p>
            )}
            {trial.contactEmail && (
              <p>
                <a
                  href={`mailto:${trial.contactEmail}`}
                  className="text-secondary hover:underline"
                >
                  {trial.contactEmail}
                </a>
              </p>
            )}
            {trial.contactPhone && (
              <p>
                <a
                  href={`tel:${trial.contactPhone}`}
                  className="text-secondary hover:underline"
                >
                  {trial.contactPhone}
                </a>
              </p>
            )}
            {!trial.principalInvestigator && !trial.contactEmail && !trial.contactPhone && (
              <p className="text-muted">
                Contact information not available. Visit the institution website for details.
              </p>
            )}
          </div>
        </div>

        {/* Metadata + Actions */}
        <div className="p-6 bg-gray-50/50">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">
            Details
          </h2>
          <div className="space-y-1 text-sm text-muted mb-4">
            <p>First listed: {formatDate(trial.firstSeen)}</p>
            <p>Last seen on the source page: {formatDate(trial.lastSeen)}. Confirm enrollment with the study team.</p>
            {trial.avmaRegistryId && (
              <p>AVMA Registry: {trial.avmaRegistryId}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            {source && (
              <a
                href={source}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-md text-sm hover:bg-primary-light transition-colors"
              >
                View on Institution Website
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
            <ShareTrial />
            <PrintTrial />
          </div>
        </div>
      </div>
    </div>
  );
}
