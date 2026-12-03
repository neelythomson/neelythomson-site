import TrackedLink from "@/components/TrackedLink";
import { BOOKING_URL } from "@/lib/site";

// The free first step for founders before the first marketing hire. Same
// words as the outbound emails, so a founder who checks the site after an
// email finds the offer they were sent. Falls back to the enquiry form when
// no booking link is set.
export default function SessionOffer({
  place,
  className = "",
}: {
  place: string;
  className?: string;
}) {
  const href = BOOKING_URL || "/#start";
  const external = Boolean(BOOKING_URL);
  return (
    <div className={`border-t border-rule pt-7 ${className}`}>
      <p className="label mb-4">A free first step</p>
      <p className="measure text-base leading-[1.68] text-ink">
        Start with a free 20-minute working session. We settle which role to
        hire and at what level, and you keep a one-page recommendation.
      </p>
      <p className="mt-4">
        <TrackedLink
          event="book_call_click"
          place={place}
          label="Book the 20-minute session"
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="border-b border-accent pb-0.5 text-sm font-medium text-ink transition-colors hover:text-accent"
        >
          Book the 20-minute session &nbsp;&rarr;
        </TrackedLink>
      </p>
    </div>
  );
}
