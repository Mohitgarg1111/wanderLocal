import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Community Stories — WanderLocal",
  description:
    "Real stories from travelers who went local. Unsponsored. Unfiltered.",
};

const stories = [
  {
    id: 1,
    title: "5 days in Chitkul — why I almost didn't come back",
    author: "Priya M.",
    location: "Chitkul, Kinnaur",
    date: "October 2024",
    excerpt:
      "I had 3G signal for exactly 45 minutes during my whole trip. The rest was glacier views, Nima's butter tea, and a silence so complete it felt physical. I've been to 14 countries. Chitkul is the only place I've felt genuinely far away.",
    readTime: "5 min read",
    tag: "Solo Travel",
  },
  {
    id: 2,
    title: "Working remotely from Jibhi for a month — honest review",
    author: "Arjun S.",
    location: "Jibhi, Tirthan Valley",
    date: "August 2024",
    excerpt:
      "The wifi at Pine Perch is exactly as described — basic. I learned to batch my uploads in the evenings. But waking up to stream sounds and working from a balcony in the pines gave me more focused hours than any coworking space.",
    readTime: "7 min read",
    tag: "Workation",
  },
  {
    id: 3,
    title: "First solo trip: Shoja taught me how to travel slowly",
    author: "Anika R.",
    location: "Shoja, Seraj",
    date: "June 2024",
    excerpt:
      "I arrived with an itinerary. On day 1 I abandoned it. There's something about Shoja's meadow light at 6am that recalibrates everything you thought you needed to see and do. I sat on the same rock for three mornings in a row.",
    readTime: "4 min read",
    tag: "Solo Travel",
  },
  {
    id: 4,
    title: "Tirthan Valley with my parents — what worked, what didn't",
    author: "Kartik B.",
    location: "Tirthan Valley",
    date: "May 2024",
    excerpt:
      "My parents are in their 60s and had never done a mountain trip. Gushaini Village Stay was the right call — Meena treated them like family. The altitude was fine. The narrow roads were the hardest part to explain.",
    readTime: "6 min read",
    tag: "Family Travel",
  },
];

export default function CommunityPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Hero */}
      <div className="bg-[#1a1309] py-16 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel light>Community Stories</SectionLabel>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2 mb-4 leading-tight">
            Real stories. No sponsorships.
          </h1>
          <p className="text-[15px] text-brand-300 leading-relaxed max-w-xl">
            Travelers who went local, stayed with hosts, and came back with
            stories worth telling. Unfiltered. Unsponsored.
          </p>
        </div>
      </div>

      {/* Stories */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {stories.map((s) => (
            <article
              key={s.id}
              className="bg-white border border-brand-200 rounded-2xl p-7 hover:shadow-md transition-shadow flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-primary">
                  {s.tag}
                </span>
                <span className="text-[11px] text-stone-soft">
                  {s.readTime}
                </span>
              </div>
              <div>
                <h2 className="font-serif text-xl text-forest font-bold leading-snug mb-2">
                  {s.title}
                </h2>
                <p className="text-[12px] text-stone-soft mb-3">
                  {s.author} · {s.location} · {s.date}
                </p>
                <p className="text-[14px] text-stone-muted leading-relaxed">
                  {s.excerpt}
                </p>
              </div>
              <button className="self-start text-[13px] font-semibold text-amber-primary hover:underline underline-offset-2 mt-auto">
                Read full story →
              </button>
            </article>
          ))}
        </div>

        {/* Submit CTA */}
        <div className="bg-forest rounded-2xl p-8 text-center">
          <h2 className="font-serif text-2xl text-white font-bold mb-3">
            Share your story
          </h2>
          <p className="text-brand-300 text-[14px] mb-6 max-w-md mx-auto leading-relaxed">
            Traveled to one of our destinations? Stayed with a local host? We'd
            love to feature your honest account.
          </p>
          <a
            href="mailto:stories@wanderlocal.in?subject=My WanderLocal Story"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-primary text-white text-sm font-bold hover:bg-amber-dark transition-colors"
          >
            Submit your story →
          </a>
        </div>
      </div>
    </div>
  );
}
