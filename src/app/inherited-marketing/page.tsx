import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Byline from "@/components/Byline";
import ReadNext from "@/components/ReadNext";

const TITLE = "Ten Questions About the Marketing You Inherited: A One-Page List for a New CEO";
const DESCRIPTION =
  "A free one-page list for a CEO in the first ninety days. Ten yes-or-no questions about the marketing function you inherited: the number it owns, the lead definition, tracking, spend, the team, AI use, approvals, and whether the work keeps running.";
const URL = "https://neelythomson.com/inherited-marketing";
const PUBLISHED = "2026-11-30";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Neely Thomson",
    locale: "en_US",
    type: "article",
  },
};

const groups = [
  {
    t: "The number",
    items: [
      "Does marketing own a pipeline or revenue number that sales also recognizes?",
      "Is there a written definition of a qualified lead that the sales leader agreed to?",
      "Is it written down who owns each step from first touch to closed deal?",
    ],
  },
  {
    t: "The tracking",
    items: [
      "Can you see in the CRM where last quarter's pipeline came from?",
      "Do you know which systems run marketing (CRM, automation, lead routing, reporting) and who runs each one?",
    ],
  },
  {
    t: "The money and the people",
    items: [
      "Do you know what marketing spends by channel, and who approves it?",
      "Do you have a current list of the team, agencies and contractors, and what each one produces?",
      "Do you know which AI tools the team uses, and who is responsible for what they produce?",
    ],
  },
  {
    t: "The rules",
    items: ["Is it written down which regulations marketing works under, and who approves claims?"],
  },
  {
    t: "The test",
    items: ["If the person running marketing left tomorrow, would the work keep running?"],
  },
];

const bands = [
  { range: "8 to 10", t: "The basics are in place.", b: "Set targets. Close the open questions as you go." },
  { range: "5 to 7", t: "Close the gaps first.", b: "Settle the open questions before you set a pipeline target or hire. Most take one conversation between you and the sales leader." },
  { range: "0 to 4", t: "The function was never set up.", b: "That work comes before a new marketing leader. A leader hired into this spends the first months building the basics." },
];

const all = groups.flatMap((g) => g.items);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: TITLE,
      description: DESCRIPTION,
      url: URL,
      datePublished: `${PUBLISHED}T12:00:00-05:00`,
      dateModified: `${PUBLISHED}T12:00:00-05:00`,
      image: [`${URL}/opengraph-image`],
      author: { "@id": "https://neelythomson.com/#person" },
      publisher: { "@id": "https://neelythomson.com/#person" },
    },
    {
      "@type": "ItemList",
      name: "Ten questions about the marketing function a new CEO inherits",
      itemListElement: all.map((q, i) => ({ "@type": "ListItem", position: i + 1, name: q })),
    },
  ],
};

const link = "border-b border-accent pb-px text-ink transition-colors hover:text-accent";

export default function InheritedMarketing() {
  let n = 0;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <Breadcrumbs items={[{ name: "The marketing you inherited", url: URL }]} />
      <main id="main">
        <section className="px-6 pt-24 pb-20 sm:px-10 sm:pt-28 sm:pb-24">
          <div className="mx-auto max-w-[960px]">
            <p className="label mb-8">For a new CEO · Ten questions</p>
            <h1 className="display mb-8 max-w-[18ch] text-[clamp(2.2rem,4.8vw,3.8rem)]">
              Ten questions about the marketing you inherited.
            </h1>
            <p className="measure text-[17px] leading-[1.62] text-muted">
              For a CEO in the first ninety days. Answer each one yes or no.
              Every no is something to settle before you set a pipeline
              target or hire. It takes about ten minutes, and most of the
              answers are one conversation away.
            </p>
            <Byline date={PUBLISHED} label="Published" className="mt-6" />
            <div className="mt-12 border-t border-ink">
              {groups.map((g) => (
                <div key={g.t} className="grid gap-3 border-b border-rule py-7 md:grid-cols-[170px_1fr] md:gap-10">
                  <span className="label pt-1">{g.t}</span>
                  <ol className="space-y-4">
                    {g.items.map((q) => {
                      n += 1;
                      return (
                        <li key={q} className="grid grid-cols-[2.4rem_1fr] gap-2">
                          <span className="label pt-1 tnum">{String(n).padStart(2, "0")}</span>
                          <p className="max-w-[62ch] text-[16px] leading-[1.65] text-ink">{q}</p>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </div>
            <ReadNext
              className="mt-10"
              next={{
                lead: "Hiring a marketing leader soon?",
                href: "/scorecard",
                text: "Score the job posting before it goes live",
              }}
              step={{
                lead: "The open questions are the function a new leader walks into. You can build it first:",
                href: "/before-you-hire",
                text: "Build the function, then hire the person who runs it",
              }}
            />
          </div>
        </section>

        <section className="border-t border-rule bg-band px-6 pt-20 pb-16 sm:px-10 sm:pt-24 sm:pb-20">
          <div className="mx-auto max-w-[960px]">
            <p className="label mb-8">How to read the score</p>
            <div className="grid gap-x-12 gap-y-9 md:grid-cols-3">
              {bands.map((b) => (
                <div key={b.range}>
                  <p className="label mb-3 tnum">{b.range}</p>
                  <h2 className="display-xs mb-3 text-[21px]">{b.t}</h2>
                  <p className="text-[14px] leading-[1.7] text-muted">{b.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-rule px-6 pt-16 pb-16 sm:px-10">
          <div className="mx-auto max-w-[960px]">
            <p className="label mb-5">Who made this</p>
            <p className="measure text-base leading-[1.68] text-muted">
              I&apos;m{" "}
              <a href="/about" className={link}>
                Neely Thomson
              </a>
              . I build marketing functions for B2B software companies,
              mostly in regulated markets, then hand them to the team that
              runs them. If you&apos;d like a second read of your answers,
              send them to{" "}
              <a href="mailto:hello@neelythomson.com?subject=Ten%20questions" className={link}>
                hello@neelythomson.com
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
