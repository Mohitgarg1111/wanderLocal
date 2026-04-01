import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Travel Tips — WanderLocal",
  description:
    "Practical advice for traveling to offbeat Himalayan destinations. Packing, altitude, permits, and more.",
};

const tipSections = [
  {
    title: "Altitude & Health",
    emoji: "🏔",
    tips: [
      "Anything above 2,500m warrants at least one acclimatisation night. Don't push up too fast.",
      "Drink 3–4 litres of water daily at altitude — significantly more than you would at sea level.",
      "Avoid alcohol for the first 24 hours after gaining significant altitude.",
      "Diamox (acetazolamide) helps many people but consult a doctor before taking it.",
      "If you feel a headache, nausea, or unusual fatigue — descend, don't push through.",
      "Chitkul (3,450m) and Shoja (2,700m) require genuine acclimatisation — don't treat them like a weekend drive.",
    ],
  },
  {
    title: "Getting There",
    emoji: "🚌",
    tips: [
      "HRTC Volvo buses from Delhi are reliable, affordable, and reach most Himachal towns overnight.",
      "For Tirthan Valley and Jibhi: reach Aut by bus, then take shared taxis toward Banjar.",
      "For Chitkul: plan 2 days of travel from Delhi. Shimla → Reckong Peo → Sangla → Chitkul.",
      "Shared taxis run on local schedules — last departures are usually 2–4pm depending on the route.",
      "Private taxi hire is flexible but adds up. For groups of 4+, it often makes sense financially.",
      "Don't rely on Ola/Uber beyond major towns like Kullu or Shimla.",
    ],
  },
  {
    title: "Money & Connectivity",
    emoji: "💳",
    tips: [
      "Carry cash. ATMs thin out rapidly beyond major towns. Stock up in Kullu, Manali, Rampur, or Shimla.",
      "BSNL SIM has the widest network coverage in remote Himachal. Airtel works in some areas. Jio is patchy.",
      "Most local stays accept only cash. Confirm in advance if you want to pay via UPI.",
      "Budget ₹2,000–₹5,000/day for a comfortable experience including stay, food, and local transport.",
      "Wifi at most budget stays is basic. If you need reliable connectivity, confirm before booking.",
    ],
  },
  {
    title: "Packing Essentials",
    emoji: "🎒",
    tips: [
      "Layers always beat heavy jackets. Temperatures swing 15–20°C between day and night in the mountains.",
      "A quality rain poncho or waterproof shell is non-negotiable June–September.",
      "Trekking poles reduce knee load dramatically on longer descents — worth renting locally.",
      "Carry a headtorch with spare batteries — power cuts happen in remote areas.",
      "Sunscreen SPF 50+ at altitude — UV exposure is significantly higher than at sea level.",
      "A reusable water bottle and purification tablets. Don't add to plastic waste in remote areas.",
      "Woolen socks — your feet will thank you above 2,000m even in summer.",
    ],
  },
  {
    title: "Responsible Travel",
    emoji: "🌿",
    tips: [
      "Pack out everything you pack in. There is no waste management infrastructure in remote villages.",
      "Don't geotag exact locations of sensitive spots — some of these places are pristine because people don't know exactly where they are.",
      "Ask before photographing villagers — especially elders and children.",
      "Buy local. Eat at the dhaba, buy honey from the farmer, hire the local guide.",
      "Respect local customs — many mountain communities are conservative. Dress modestly in villages.",
      "Do not disturb religious sites. Ask if you're unsure whether entry is appropriate.",
    ],
  },
  {
    title: "Permits",
    emoji: "📋",
    tips: [
      "Chitkul requires an Inner Line Permit (ILP) for Indian nationals — obtain it in Reckong Peo.",
      "Great Himalayan National Park (GHNP) entry requires a permit — available at the Sai Ropa entry point.",
      "Foreign nationals require additional permits for many border-adjacent areas in Kinnaur.",
      "Always carry government-issued photo ID. Multiple checkpoints exist on sensitive routes.",
      "Permits are free or low-cost — don't skip them. They fund conservation.",
    ],
  },
];

export default function TipsPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Hero */}
      <div className="bg-forest py-16 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel light>Practical Advice</SectionLabel>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
            Travel Tips for Offbeat Himachal
          </h1>
          <p className="text-[15px] text-brand-300 leading-relaxed max-w-xl">
            Honest, practical advice from people who've made the mistakes so you
            don't have to.
          </p>
        </div>
      </div>

      {/* Tips sections */}
      <div className="max-w-screen-lg mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col gap-10">
          {tipSections.map((section) => (
            <section
              key={section.title}
              className="bg-white border border-brand-200 rounded-2xl overflow-hidden"
            >
              <div className="bg-brand-100 px-7 py-5 border-b border-brand-200 flex items-center gap-3">
                <span className="text-2xl">{section.emoji}</span>
                <h2 className="font-serif text-xl text-forest font-bold">
                  {section.title}
                </h2>
              </div>
              <div className="p-7">
                <ul className="flex flex-col gap-4">
                  {section.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-primary flex-shrink-0 mt-2" />
                      <p className="text-[14px] text-forest/80 leading-relaxed">
                        {tip}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
