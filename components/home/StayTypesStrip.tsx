import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";

const stayTypes = [
  { emoji: "🏡", type: "Village Homestay", desc: "Sleep in a local family home" },
  { emoji: "⛺", type: "Riverside Camp", desc: "Canvas tents by mountain rivers" },
  { emoji: "🌲", type: "Eco Cottage", desc: "Stone and wood, locally built" },
  { emoji: "🏔", type: "Kinnauri Stays", desc: "Heritage homes near the frontier" },
];

export function StayTypesStrip() {
  return (
    <section className="bg-brand-100 py-20 px-6 lg:px-12">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <SectionLabel>Local Stays</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-4xl text-forest font-bold leading-tight mb-5">
            Sleep where tourists don't know to look
          </h2>
          <p className="text-[15px] text-stone-muted leading-relaxed mb-6">
            From riverstone camps to century-old Kinnauri homestays — every
            stay we list is real, independently run, and can be contacted
            directly. No booking fees. No inflated platform rates.
          </p>
          <div className="bg-amber-primary/10 border-l-[3px] border-amber-primary rounded-r-lg px-4 py-3.5 mb-6">
            <p className="text-[13px] text-stone-muted leading-relaxed">
              <strong className="text-amber-dark">Booking notice:</strong>{" "}
              WanderLocal helps you discover trusted local stays. Bookings and
              payments happen directly with the host.
            </p>
          </div>
          <Link
            href="/stays"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-forest text-white text-sm font-bold hover:bg-forest/80 transition-colors"
          >
            Browse Local Stays →
          </Link>
        </div>

        {/* Right: type grid */}
        <div className="grid grid-cols-2 gap-4">
          {stayTypes.map((s) => (
            <div
              key={s.type}
              className="bg-white rounded-xl p-5 border border-brand-200 hover:shadow-sm transition-shadow"
            >
              <span className="text-3xl block mb-3">{s.emoji}</span>
              <h3 className="text-sm font-bold text-forest mb-1">{s.type}</h3>
              <p className="text-[12px] text-stone-soft">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
