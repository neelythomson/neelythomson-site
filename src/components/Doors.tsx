import StartCta from "@/components/StartCta";

const doors = [
  {
    n: "01",
    when: "Before the hire",
    name: "The First Hire Plan",
    figure: "Six weeks",
    body:
      "I design the function your first marketer walks into: the role and level, the twelve-month plan, the budget, the stack, and the scoreboard. They start with a plan on day one.",
    href: "/first-hire-plan",
    cta: "What the six weeks produce",
  },
  {
    n: "02",
    when: "After the hire",
    name: "The Marketing Engine",
    figure: "Ninety days",
    body:
      "You have a marketer and no engine. A two-week Diagnostic finds what is leaking, then I build the three layers in your tools and train your team to run them.",
    href: "/diagnostic",
    cta: "How the Diagnostic runs",
  },
];

export default function Doors() {
  return (
    <section
      id="packages"
      className="scroll-mt-20 border-t border-rule px-6 pt-24 pb-20 sm:px-10 sm:pt-28 sm:pb-24"
    >
      <span id="doors" className="block" aria-hidden="true" />
      <div className="mx-auto max-w-[960px]">
        <p className="label mb-8">Two ways in</p>

        <h2 className="display-sm mb-7 max-w-[22ch] text-[clamp(1.9rem,3.4vw,2.9rem)]">
          Before your first marketing hire, or after it.
        </h2>

        <div className="mt-11 grid items-start gap-x-10 gap-y-12 md:grid-cols-2">
          {doors.map((d, i) => (
            <div
              key={d.name}
              className={`border-t-2 border-ink pt-7 ${
                i > 0 ? "md:border-l md:border-l-rule md:pl-10" : "md:pr-2"
              }`}
            >
              <p className="label mb-5">
                {d.n} <span className="mx-0.5">&middot;</span> {d.when}
              </p>

              <h3 className="display-xs mb-3 text-[24px]">{d.name}</h3>
              <div className="display tnum text-[28px] leading-none text-accent">
                {d.figure}
              </div>

              <p className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.7] text-muted">
                {d.body}
              </p>

              <a
                href={d.href}
                className="mt-5 inline-block border-b border-accent pb-px text-[13px] text-ink transition-colors hover:text-accent"
              >
                {d.cta} &rarr;
              </a>
            </div>
          ))}
        </div>

        <p className="measure mt-12 border-t border-rule pt-7 text-[15px] leading-[1.7] text-muted">
          Both are a fixed fee with a fixed end date, quoted on the first
          call. If you want me close by afterward, that&apos;s{" "}
          <a
            href="/faq#what-is-the-advisory-seat"
            className="border-b border-accent pb-px text-ink transition-colors hover:text-accent"
          >
            the Advisory Seat
          </a>
          .
        </p>

        <StartCta place="packages" className="mt-8" />
      </div>
    </section>
  );
}
