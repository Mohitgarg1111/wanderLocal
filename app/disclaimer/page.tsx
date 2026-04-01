import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer — WanderLocal",
};

const items = [
  {
    title: "Not a booking platform",
    body: "WanderLocal is a discovery and information service only. We do not accept bookings, process payments, or act as an agent for any host or establishment listed on this platform. All transactions are directly between the traveler and the host.",
  },
  {
    title: "No endorsement",
    body: "Listing a stay, food spot, or destination on WanderLocal does not constitute a formal endorsement or guarantee of quality. We curate listings based on local research and traveler feedback, but we cannot verify all details in real time.",
  },
  {
    title: "Safety responsibility",
    body: "Travel to remote mountain destinations involves inherent risk. Travelers are responsible for assessing and managing their own safety. Information about safety conditions, road accessibility, weather, and permits may change. Always verify current conditions locally before traveling.",
  },
  {
    title: "Hidden spots",
    body: "We share the locations of hidden and off-trail spots with the trust that visitors will exercise responsible behavior — leave no trace, respect local ecosystems, and avoid geotagging sensitive locations that could lead to overcrowding or environmental damage.",
  },
  {
    title: "Pricing accuracy",
    body: "All prices mentioned on this platform are approximate and indicative only. Actual prices are set by individual hosts and may vary by season, availability, or group size. Always confirm current pricing directly with the host before making arrangements.",
  },
  {
    title: "External links",
    body: "Links to WhatsApp, Instagram, Google Maps, and external host websites are provided as a convenience. WanderLocal has no control over external services and is not responsible for their content, availability, or data practices.",
  },
];

export default function DisclaimerPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="font-serif text-3xl text-forest font-bold mb-3">
          Disclaimer
        </h1>
        <p className="text-[14px] text-stone-soft mb-10">
          Please read this carefully before using WanderLocal.
        </p>
        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-brand-200 rounded-2xl p-6"
            >
              <h2 className="font-semibold text-base text-forest mb-2">
                {item.title}
              </h2>
              <p className="text-[14px] text-forest/75 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
