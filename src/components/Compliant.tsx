// The one dark band on the homepage, kept to a single statement. The detail
// (review states, procurement calendars, the security reviewer) lives on the
// industry pages it links to.
export default function Compliant() {
  const link = "border-b border-white/40 pb-px text-white transition-colors hover:text-accent";
  return (
    <section id="compliant" className="scroll-mt-20 bg-ink px-6 py-20 text-band sm:px-10 sm:py-24">
      <span id="regulated" className="block" aria-hidden="true" />
      <div className="mx-auto max-w-[960px]">
        <p className="label mb-8 text-white/70">Regulated software</p>

        <h2 className="display-sm mb-7 max-w-[22ch] text-[clamp(1.9rem,3.4vw,2.9rem)] text-white">
          Built to pass legal review.
        </h2>

        <p className="measure text-[17px] leading-[1.68] text-white/70">
          I built marketing this way at a payments company under NACHA and
          CFPB, with review inside the workflow instead of at the end. It cut
          manual campaign work by 60%.
        </p>

        <p className="mt-7 text-[13px] text-white/70">
          <a href="/fractional-cmo-fintech" className={link}>
            Fintech and payments
          </a>
          <span className="mx-2">&middot;</span>
          <a href="/fractional-cmo-credit-unions" className={link}>
            Credit unions
          </a>
        </p>
      </div>
    </section>
  );
}
