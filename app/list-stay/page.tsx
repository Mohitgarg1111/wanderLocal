import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "List Your Stay — Join WanderLocal",
  description:
    "Host travelers who want to experience your destination the local way. No platform fees.",
};

const benefits = [
  {
    emoji: "💰",
    title: "No listing fees",
    body: "We don't charge you to be listed. We don't take a commission. You keep 100% of what guests pay you.",
  },
  {
    emoji: "📱",
    title: "Direct contact only",
    body: "Guests contact you directly via WhatsApp or call. No middleman. No booking system between you and your guest.",
  },
  {
    emoji: "🌿",
    title: "Right-fit travelers",
    body: "Our audience is specifically looking for offbeat, local, authentic experiences. They're not here for 5-star amenities.",
  },
  {
    emoji: "🏔",
    title: "Curated, not crowded",
    body: "We list a small number of stays per destination. Being listed here means something.",
  },
];

const criteria = [
  "Your stay is independently run — not part of a hotel chain or OTA",
  "You or your family live in or near the destination",
  "Guests can contact you directly (WhatsApp, call, or email)",
  "You can host travelers responsibly — with basic safety standards",
  "You're open to sharing local knowledge with your guests",
];

export default function ListStayPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Hero */}
      <div className="bg-forest py-16 px-6 lg:px-12">
        <div className="max-w-screen-lg mx-auto">
          <SectionLabel light>For Local Hosts</SectionLabel>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2 mb-4 leading-tight">
            List your stay on WanderLocal
          </h1>
          <p className="text-[15px] text-brand-300 leading-relaxed max-w-xl">
            We help independent local hosts reach travelers who are specifically
            looking for authentic, local experiences — not tourist packages.
          </p>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-6 lg:px-12 py-14">
        {/* Benefits */}
        <section className="mb-16">
          <h2 className="font-serif text-2xl text-forest font-bold mb-8">
            Why list with us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="bg-white border border-brand-200 rounded-2xl p-6"
              >
                <span className="text-3xl block mb-3">{b.emoji}</span>
                <h3 className="font-semibold text-base text-forest mb-2">
                  {b.title}
                </h3>
                <p className="text-sm text-stone-muted leading-relaxed">
                  {b.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Criteria */}
        <section className="mb-16">
          <h2 className="font-serif text-2xl text-forest font-bold mb-6">
            Who we list
          </h2>
          <div className="bg-white border border-brand-200 rounded-2xl p-7">
            <p className="text-[14px] text-stone-muted mb-5 leading-relaxed">
              We don't list every stay that applies. We look for hosts who
              genuinely represent local, independent hospitality.
            </p>
            <ul className="flex flex-col gap-3">
              {criteria.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 text-[14px] text-forest/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-primary flex-shrink-0 mt-2" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Application form */}
        <section>
          <h2 className="font-serif text-2xl text-forest font-bold mb-6">
            Apply to be listed
          </h2>
          <div className="bg-white border border-brand-200 rounded-2xl p-7">
            <p className="text-[14px] text-stone-muted mb-6 leading-relaxed">
              In Phase 1, we're reviewing applications manually. Send us the
              details below and we'll get back within 5–7 days.
            </p>

            <form
              action="mailto:hello@wanderlocal.in"
              method="get"
              encType="text/plain"
              className="flex flex-col gap-5"
            >
              {[
                {
                  name: "name",
                  label: "Your name",
                  type: "text",
                  placeholder: "Rajesh Thakur",
                },
                {
                  name: "stay_name",
                  label: "Stay / property name",
                  type: "text",
                  placeholder: "The Pine Perch",
                },
                {
                  name: "location",
                  label: "Village / town",
                  type: "text",
                  placeholder: "Jibhi, Himachal Pradesh",
                },
                {
                  name: "whatsapp",
                  label: "WhatsApp number",
                  type: "tel",
                  placeholder: "+91 98765 43210",
                },
                {
                  name: "stay_type",
                  label: "Type of stay",
                  type: "text",
                  placeholder: "Wooden cottage / Homestay / Camp / etc.",
                },
                {
                  name: "price_range",
                  label: "Approximate price range",
                  type: "text",
                  placeholder: "₹1,500 – ₹2,500 per night",
                },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block text-[12px] font-bold uppercase tracking-wide text-stone-muted mb-1.5">
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    name={f.name}
                    placeholder={f.placeholder}
                    className="w-full px-4 py-3 text-[14px] border border-brand-200 rounded-xl bg-brand-50 focus:outline-none focus:border-amber-primary transition-colors"
                  />
                </div>
              ))}

              <div>
                <label className="block text-[12px] font-bold uppercase tracking-wide text-stone-muted mb-1.5">
                  Tell us about your stay
                </label>
                <textarea
                  name="description"
                  rows={4}
                  placeholder="What makes your stay special? What can guests expect? What's nearby?"
                  className="w-full px-4 py-3 text-[14px] border border-brand-200 rounded-xl bg-brand-50 focus:outline-none focus:border-amber-primary transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-amber-primary text-white text-sm font-bold hover:bg-amber-dark transition-colors"
              >
                Send Application →
              </button>

              <p className="text-[11px] text-stone-soft text-center">
                This opens your email client with a pre-filled message. No data
                is stored on our servers.
              </p>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
