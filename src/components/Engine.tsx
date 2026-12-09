const layers = [
  {
    n: "01",
    name: "The strategy layer",
    does: "Decides who you sell to and what you say.",
  },
  {
    n: "02",
    name: "The operating system",
    does: "Moves leads from first touch to sales without anyone chasing them.",
  },
  {
    n: "03",
    name: "The optimization loop",
    does: "Shows what each channel returned in pipeline and revenue, every month.",
  },
];

export default function Engine() {
  return (
    <section id="engine" className="scroll-mt-20 border-t border-rule px-6 pt-24 pb-20 sm:px-10 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[960px]">
        <p className="label mb-8">How it works</p>

        <h2 className="display-sm mb-7 max-w-[22ch] text-[clamp(1.9rem,3.4vw,2.9rem)]">
          Systems that produce revenue, built in your tools and handed to a
          named person on your team.
        </h2>

        <ol className="mt-11 border-b border-rule">
          {layers.map((l) => (
            <li
              key={l.name}
              className="grid gap-1.5 border-t border-rule py-6 md:grid-cols-[210px_1fr] md:items-baseline md:gap-10"
            >
              <p className="text-[13px] font-medium text-ink">
                <span className="label mr-3 text-accent">{l.n}</span>
                {l.name}
              </p>
              <p className="display-xs text-[21px] leading-[1.4]">{l.does}</p>
            </li>
          ))}
        </ol>

        <p className="mt-9">
          <a
            href="/marketing-engine"
            className="border-b border-accent pb-px text-[13px] text-ink transition-colors hover:text-accent"
          >
            What gets built in each layer &rarr;
          </a>
        </p>
      </div>
    </section>
  );
}
