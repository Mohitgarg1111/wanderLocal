import { SectionLabel } from "@/components/ui/SectionLabel";

const steps = [
  {
    num: "01",
    title: "Discover",
    body: "Browse hand-curated offbeat destinations with local intel — not travel blog clichés.",
  },
  {
    num: "02",
    title: "Explore",
    body: "Read destination guides, food spots, hidden places, and honest traveler tips.",
  },
  {
    num: "03",
    title: "Connect",
    body: "Contact hosts directly via WhatsApp or call. No middleman. No platform fees.",
  },
  {
    num: "04",
    title: "Experience",
    body: "Arrive knowing where to eat, what to skip, and who to ask for the real story.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-brand-50 py-20 px-6 lg:px-12">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest font-bold">
            Discovery without the noise
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((s) => (
            <div key={s.num} className="flex flex-col gap-3">
              <span className="text-[11px] font-black tracking-widest text-amber-primary">
                {s.num}
              </span>
              <h3 className="font-serif text-xl text-forest font-bold">
                {s.title}
              </h3>
              <p className="text-sm text-stone-muted leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
