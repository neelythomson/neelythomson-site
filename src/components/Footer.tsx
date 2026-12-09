import TrackedLink from "@/components/TrackedLink";

const groups = [
  {
    title: "Work with me",
    links: [
      { label: "The First Hire Plan", href: "/first-hire-plan" },
      { label: "The Diagnostic", href: "/diagnostic" },
      { label: "The Marketing Engine", href: "/marketing-engine" },
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Your first marketing hire", href: "/first-marketing-hire" },
      { label: "Before you hire", href: "/before-you-hire" },
      { label: "Fractional vs. full-time", href: "/fractional-cmo-vs-full-time" },
      { label: "Fractional CMO for fintech", href: "/fractional-cmo-fintech" },
      { label: "Fractional CMO for credit unions", href: "/fractional-cmo-credit-unions" },
      { label: "Writing", href: "/writing" },
    ],
  },
];

const link = "transition-colors hover:text-accent";

export default function Footer() {
  return (
    <div className="mx-auto max-w-[960px] px-6 sm:px-10">
      <footer className="border-t border-rule py-11 text-[12.5px] text-faint">
        <div className="grid gap-9 sm:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="label mb-4">{g.title}</p>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={link}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="label mb-4">Elsewhere</p>
            <ul className="space-y-2.5">
              <li>
                <TrackedLink
                  event="linkedin_click"
                  place="footer"
                  href="https://www.linkedin.com/in/neelythomson"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  LinkedIn
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  event="signed_off_click"
                  place="footer"
                  href="https://signedoffstories.com/?utm_source=neelythomson.com&utm_medium=referral&utm_campaign=footer"
                  target="_blank"
                  rel="noopener"
                  className={link}
                >
                  Signed Off
                </TrackedLink>
              </li>
              <li>
                <a href="/privacy" className={link}>
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10">&copy; {new Date().getFullYear()} Neely Thomson</p>
      </footer>
    </div>
  );
}
