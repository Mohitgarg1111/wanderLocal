import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use — WanderLocal",
};

const sections = [
  {
    title: "What WanderLocal is",
    body: "WanderLocal is a travel discovery and information platform. We provide curated information about offbeat destinations, local stays, food spots, and itineraries. We are not a booking platform, travel agent, or tour operator.",
  },
  {
    title: "No booking or payment processing",
    body: "WanderLocal does not facilitate bookings, accept payments, or act as an intermediary between travelers and hosts. All arrangements — pricing, availability, payment, and cancellation — are made directly between you and the host.",
  },
  {
    title: "Accuracy of information",
    body: "We make reasonable efforts to keep destination, stay, and food information accurate. However, we cannot guarantee that all information is current. Prices, availability, and operating hours are subject to change. Always confirm directly with the host or establishment.",
  },
  {
    title: "User conduct",
    body: "You agree to use this platform for personal, non-commercial discovery purposes. You will not scrape, copy, or redistribute our curated content without permission. You will not use host contact details for spam or harassment.",
  },
  {
    title: "External links",
    body: "WanderLocal links to external websites and services. We are not responsible for the content, accuracy, or practices of any third-party site.",
  },
  {
    title: "Limitation of liability",
    body: "WanderLocal is provided 'as is'. We are not liable for any loss, injury, or dissatisfaction arising from travel arrangements made based on information on this platform.",
  },
  {
    title: "Governing law",
    body: "These terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of courts in India.",
  },
  {
    title: "Contact",
    body: "For terms-related questions: legal@wanderlocal.in",
  },
];

export default function TermsPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="font-serif text-3xl text-forest font-bold mb-2">
          Terms of Use
        </h1>
        <p className="text-[13px] text-stone-soft mb-10">
          Last updated: January 2025
        </p>
        <div className="flex flex-col gap-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-semibold text-forest text-base mb-2">
                {s.title}
              </h2>
              <p className="text-[14px] text-forest/80 leading-relaxed">
                {s.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
