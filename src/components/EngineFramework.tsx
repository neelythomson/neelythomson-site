import TrackedLink from "@/components/TrackedLink";

// The framework on one screen: three layers, and for each one what gets
// built, what the company owns afterward, and where it has worked. Real text
// in a hairline grid (not an image), so it reads on a phone and in retrieval.
const layers = [
  {
    n: "01",
    name: "The strategy layer",
    verb: "points it",
    built: [
      "ICP and subsegments",
      "A one-page go-to-market",
      "Positioning and messaging",
      "Channel bets with kill and scale criteria",
    ],
    own: ["The Engine Doc", "The Messaging Kit"],
    proof: "A technology services firm moved from broad-market marketing to a named-account motion its own team runs.",
    href: "/work/enterprise-abm",
    link: "Enterprise ABM, on a lean budget",
  },
  {
    n: "02",
    name: "The operating system",
    verb: "runs it",
    built: [
      "One lead definition",
      "Scoring and routing in the CRM",
      "The sales and marketing SLA",
      "The AI production process",
      "One intake queue, one weekly cadence",
    ],
    own: ["The Systems Spec", "A written procedure for every workflow", "The Weekly Loop"],
    proof: "60% of manual campaign work removed at a fintech payments platform, with legal inside the workflow.",
    href: "/work/fintech-payments",
    link: "A fintech engine, under NACHA and CFPB",
  },
  {
    n: "03",
    name: "The optimization loop",
    verb: "makes it cheaper per opportunity",
    built: [
      "Pipeline per dollar, by channel",
      "One five-metric scoreboard",
      "Quarterly budget moves",
      "The board one-pager",
    ],
    own: ["The Pipeline Model and Scoreboard"],
    proof: "The same engine, measured: 5:1 LTV:CAC and a 15% lift in MQL-to-opportunity conversion.",
    href: "/work/fintech-payments",
    link: "The numbers, in the case study",
  },
];

const colLabel = "mb-2 text-[10px] uppercase tracking-[0.13em] text-faint";
const item = "relative py-[3px] pl-4 text-[13.5px] leading-[1.5] text-muted";

export default function EngineFramework({ className = "" }: { className?: string }) {
  return (
    <figure className={className} aria-label="The marketing engine framework: three layers, what gets built in each, what you own afterward, and where it has worked.">
      <div className="border-t border-ink">
        {layers.map((l) => (
          <div
            key={l.n}
            className="grid gap-x-8 gap-y-5 border-b border-rule py-7 md:grid-cols-[200px_1fr_1fr_1fr]"
          >
            <div>
              <p className="label tnum mb-2">{l.n}</p>
              <h3 className="display-xs text-[21px] leading-[1.2]">{l.name}</h3>
              <p className="mt-1 text-[14px] italic text-accent">{l.verb}</p>
            </div>
            <div>
              <p className={colLabel}>What gets built</p>
              <ul>
                {l.built.map((b) => (
                  <li key={b} className={item}>
                    <span aria-hidden="true" className="absolute left-0.5 text-accent">&middot;</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={colLabel}>What you own afterward</p>
              <ul>
                {l.own.map((o) => (
                  <li key={o} className={item}>
                    <span aria-hidden="true" className="absolute left-0.5 text-accent">&middot;</span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={colLabel}>Where it has worked</p>
              <p className="text-[13.5px] leading-[1.55] text-ink">{l.proof}</p>
              <p className="mt-2 text-[12.5px]">
                <a href={l.href} className="border-b border-accent pb-px text-ink transition-colors hover:text-accent">
                  {l.link}
                </a>
              </p>
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 text-[13px] leading-[1.6] text-muted">
        <span>
          <span aria-hidden="true" className="mr-2 text-accent">&#8635;</span>
          Each quarter, what the loop learns goes back into the strategy layer.
        </span>
        <TrackedLink
          href="/marketing-engine/marketing-engine-framework.pdf"
          event="framework_pdf"
          place="marketing-engine"
          className="border-b border-accent pb-px text-ink transition-colors hover:text-accent"
        >
          Download the framework as one page (PDF)
        </TrackedLink>
      </figcaption>
    </figure>
  );
}
