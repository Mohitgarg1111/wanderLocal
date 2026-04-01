import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { stays, destinations, foodSpots } from "@/data";
import { getFoodByDestination } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";
import { ContactButton } from "@/components/ui/ContactButton";
import { FoodCard } from "@/components/food/FoodCard";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return stays.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const stay = stays.find((s) => s.slug === params.slug);
  if (!stay) return { title: "Stay Not Found" };
  return {
    title: `${stay.name} — Local Stay`,
    description: stay.description,
  };
}

export default function StayDetailPage({ params }: Props) {
  const stay = stays.find((s) => s.slug === params.slug);
  if (!stay) notFound();

  const destination = destinations.find((d) => d.id === stay.destinationId);
  const nearbyFood = getFoodByDestination(foodSpots, stay.destinationId).slice(
    0,
    3
  );

  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden bg-brand-200">
        <Image
          src={stay.images[0]}
          alt={stay.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

        {/* Back */}
        <div className="absolute top-6 left-6 lg:left-12">
          <Link
            href="/stays"
            className="flex items-center gap-1.5 text-white/90 text-sm bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-2 rounded-lg hover:bg-white/20 transition-colors"
          >
            ← All Stays
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-8 left-6 lg:left-12 right-6 lg:right-12">
          {destination && (
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-2">
              {destination.name} · {destination.region}
            </p>
          )}
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-1 leading-tight">
            {stay.name}
          </h1>
          <p className="text-white/75">
            {stay.type} · Hosted by {stay.host}
          </p>
        </div>

        {/* Thumbnail strip */}
        {stay.images.length > 1 && (
          <div className="absolute bottom-8 right-6 lg:right-12 flex gap-2">
            {stay.images.map((img, i) => (
              <div
                key={i}
                className="w-14 h-14 rounded-lg overflow-hidden border-2 border-white/40"
              >
                <Image
                  src={img}
                  alt={`${stay.name} photo ${i + 1}`}
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10">
          {/* Left column */}
          <div className="flex flex-col gap-8">
            {/* Tags + Rating */}
            <div className="flex flex-wrap items-center gap-3">
              {stay.tags.map((t) => (
                <Tag key={t} label={t} size="md" />
              ))}
              <span className="ml-auto text-sm font-bold text-amber-primary">
                ⭐ {stay.rating}{" "}
                <span className="text-stone-soft font-normal">
                  ({stay.reviews} reviews)
                </span>
              </span>
            </div>

            {/* Description */}
            <section>
              <SectionLabel>About this stay</SectionLabel>
              <p className="text-[15px] text-forest/80 leading-[1.85]">
                {stay.description}
              </p>
            </section>

            {/* Amenities */}
            <section>
              <SectionLabel>Amenities</SectionLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {stay.amenities.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-3 bg-white border border-brand-200 rounded-xl px-4 py-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-primary flex-shrink-0" />
                    <span className="text-[14px] text-forest/80">{a}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Best for */}
            <section>
              <SectionLabel>Best For</SectionLabel>
              <div className="flex flex-wrap gap-2">
                {stay.bestFor.map((b) => (
                  <span
                    key={b}
                    className="px-3 py-1.5 rounded-full text-sm font-medium bg-brand-100 border border-brand-200 text-stone-muted"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </section>

            {/* Nearby food */}
            {nearbyFood.length > 0 && (
              <section>
                <SectionLabel>Nearby Food Spots</SectionLabel>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {nearbyFood.map((f) => (
                    <FoodCard key={f.id} spot={f} />
                  ))}
                </div>
              </section>
            )}

            {/* Destination link */}
            {destination && (
              <section className="bg-brand-100 rounded-2xl p-5 border border-brand-200">
                <p className="text-[13px] text-stone-muted mb-3">
                  Want to know more about the area — hidden spots, local
                  markets, and how to reach?
                </p>
                <Link
                  href={`/destinations/${destination.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-amber-primary hover:underline underline-offset-2"
                >
                  Explore {destination.name} destination guide →
                </Link>
              </section>
            )}
          </div>

          {/* Right: sticky contact panel */}
          <aside>
            <div className="sticky top-24 flex flex-col gap-4">
              {/* Price + contact card */}
              <div className="bg-white border border-brand-200 rounded-2xl p-6 shadow-sm">
                <p className="text-2xl font-bold text-amber-primary mb-1">
                  {stay.priceRange}
                </p>
                <p className="text-[12px] text-stone-soft mb-5">
                  Pricing is approximate. Confirm directly with host.
                </p>

                {/* Booking disclaimer */}
                <div className="bg-amber-primary/10 border border-amber-primary/20 rounded-xl p-3.5 mb-5">
                  <p className="text-[12px] text-stone-muted leading-relaxed">
                    <strong className="text-amber-dark">Booking notice:</strong>{" "}
                    WanderLocal is a discovery platform only. Bookings and
                    payments happen directly with the host — not through this
                    site.
                  </p>
                </div>

                {/* Contact buttons */}
                <div className="flex flex-col gap-2.5">
                  <ContactButton
                    label="Message on WhatsApp"
                    icon="💬"
                    href={`https://wa.me/${stay.whatsapp.replace(
                      /\D/g,
                      ""
                    )}?text=Hi%20${encodeURIComponent(
                      stay.host
                    )}%2C%20I%20found%20${encodeURIComponent(
                      stay.name
                    )}%20on%20WanderLocal%20and%20would%20like%20to%20know%20about%20availability.`}
                    variant="whatsapp"
                    className="w-full justify-center py-3"
                  />
                  <ContactButton
                    label={`Call ${stay.host.split(" ")[0]}`}
                    icon="📞"
                    href={`tel:${stay.whatsapp}`}
                    variant="call"
                    className="w-full justify-center py-3"
                  />
                  {stay.instagram && (
                    <ContactButton
                      label="View on Instagram"
                      icon="📸"
                      href={`https://instagram.com/${stay.instagram.replace(
                        "@",
                        ""
                      )}`}
                      variant="instagram"
                      className="w-full justify-center py-3"
                    />
                  )}
                  {stay.externalLink && (
                    <ContactButton
                      label="Visit Website"
                      icon="🌐"
                      href={stay.externalLink}
                      variant="external"
                      className="w-full justify-center py-3"
                    />
                  )}
                </div>
              </div>

              {/* Host card */}
              <div className="bg-white border border-brand-200 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center text-base font-bold text-amber-primary">
                    {stay.host
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-forest">{stay.host}</p>
                    <p className="text-[11px] text-stone-soft">
                      Local host · {destination?.name}
                    </p>
                  </div>
                </div>
                <p className="text-[12px] text-stone-muted leading-relaxed">
                  This stay is independently run by a local host. They know the
                  area better than any travel guide.
                </p>
              </div>

              {/* Maps button */}
              <ContactButton
                label="Open location in Maps"
                icon="📍"
                href={`https://www.google.com/maps/search/${encodeURIComponent(
                  stay.name + " " + (destination?.name ?? "")
                )}`}
                variant="maps"
                className="w-full justify-center py-3"
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
