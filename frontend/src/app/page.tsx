import type { Metadata } from "next";
import HomeSearch from "./HomeSearch";

export const metadata: Metadata = {
  title: { absolute: "Veterinary Clinical Trials for Dogs, Cats & Horses | VetTrials" },
  description:
    "Find veterinary clinical trial listings for dogs, cats and horses. Search by condition, species or location, then confirm study details with the institution.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "VetTrials",
    url: "/",
    title: "Veterinary Clinical Trials for Dogs, Cats & Horses | VetTrials",
    description:
      "Search veterinary research listings by species, condition and location. Confirm availability and eligibility with the study institution.",
  },
  twitter: {
    card: "summary",
    title: "Veterinary Clinical Trials for Dogs, Cats & Horses | VetTrials",
    description:
      "Search veterinary research listings by species, condition and location. Confirm study details with the institution.",
  },
};

export default function HomePage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 pt-8">
        <h1 className="text-3xl font-bold text-text">
          Find veterinary clinical trials
        </h1>
        <p className="mt-2 text-muted max-w-3xl">
          Search veterinary research listings for dogs, cats, horses, and other
          animals in one free directory. Every listing links to its source so you
          can follow up with the institution conducting the study.
        </p>
        <nav aria-label="Browse trials by animal" className="mt-5 grid gap-2 sm:grid-cols-3 max-w-3xl">
          {[
            ["dog", "dogs"],
            ["cat", "cats"],
            ["horse", "horses"],
          ].map(([species, label]) => (
            <a
              key={species}
              href={`/?species=${species}#trial-search`}
              className="rounded-lg border border-primary/20 bg-surface px-4 py-3 font-medium text-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Clinical trials for {label}
            </a>
          ))}
        </nav>
      </section>
      <section id="how-to-search" aria-labelledby="search-example" className="max-w-7xl mx-auto px-4 pt-6 scroll-mt-4">
        <div className="rounded-lg border border-primary/10 bg-surface p-4 sm:p-5">
          <h2 id="search-example" className="text-xl font-bold text-text">
            Example: Search for dog lymphoma trials
          </h2>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
            <li>
              <a href="/?species=dog&q=lymphoma#trial-search" className="text-primary underline underline-offset-4">
                Search dog lymphoma trials
              </a>{" "}
              to look for lymphoma listings with the dog filter already selected.
            </li>
            <li>
              Under Status, select Recruiting to see studies listed as seeking
              participants. On a phone, tap Show Filters first. Unknown means the
              listing does not tell us whether enrollment is open.
            </li>
            <li>
              Open a result and select View on Institution Website. Ask the study
              team whether enrollment is still open and what makes a dog eligible.
            </li>
          </ol>
        </div>
      </section>
      <div id="trial-search" className="scroll-mt-4">
        <HomeSearch />
      </div>
      <section aria-labelledby="trials-explained" className="max-w-7xl mx-auto px-4 py-8 border-t border-primary/10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 id="trials-explained" className="text-2xl font-bold text-text">
              What are veterinary clinical trials?
            </h2>
            <p className="mt-3 text-muted leading-relaxed">
              Veterinary clinical trials are research studies involving animals.
              They evaluate treatments, diagnostic tests, medical devices, or
              procedures to answer questions about animal health. Participation
              does not guarantee a benefit for an individual animal.
            </p>
            <p className="mt-3 text-muted leading-relaxed">
              Discuss a study with your veterinarian and the research team before
              deciding whether to take part. Ask about eligibility, possible
              risks, costs, and required visits. Cornell&apos;s{" "}
              <a href="https://www.vet.cornell.edu/hospitals/clinical-trials/frequently-asked-questions" className="text-primary underline underline-offset-4">
                clinical trial questions and answers
              </a>{" "}
              explain what to consider.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-text">More ways to search</h2>
            <p className="mt-3 text-muted leading-relaxed">
              Search by condition or treatment, then narrow the results by species,
              state, or institution. You can also browse{" "}
              <a href="/?species=dog&condition=oncology#trial-search" className="text-primary underline underline-offset-4">dog oncology trials</a>,{" "}
              <a href="/?species=cat&condition=nephrology#trial-search" className="text-primary underline underline-offset-4">cat kidney trials</a>, or{" "}
              <a href="/?species=horse#trial-search" className="text-primary underline underline-offset-4">horse trials</a>.
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted leading-relaxed max-w-4xl">
          VetTrials is an independent discovery tool, not an enrolling institution.
          Listings can be out of date or contain errors. VetTrials is not affiliated
          with the American Veterinary Medical Association (AVMA) or the institutions
          listed here. Read more <a href="/about" className="text-primary underline underline-offset-4">about VetTrials</a>.
        </p>
      </section>
    </>
  );
}
