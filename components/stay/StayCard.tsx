import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import { ContactButton } from "@/components/ui/ContactButton";
import type { Stay } from "@/types";

interface StayCardProps {
  stay: Stay;
  destinationName?: string;
  compact?: boolean;
}

export function StayCard({
  stay,
  destinationName,
  compact = false,
}: StayCardProps) {
  return (
    <article className="flex flex-col md:flex-row gap-0 rounded-2xl overflow-hidden border border-brand-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Image */}
      <div className="relative md:w-[280px] min-h-[200px] flex-shrink-0">
        <Image
          src={stay.images[0]}
          alt={stay.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 280px"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {destinationName && (
          <p className="text-[11px] font-bold uppercase tracking-widest text-amber-primary mb-1.5">
            {destinationName}
          </p>
        )}

        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <h3 className="font-serif text-lg text-forest font-bold leading-tight">
              {stay.name}
            </h3>
            <p className="text-xs text-stone-soft mt-0.5">
              {stay.type} · Hosted by {stay.host}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-sm font-bold text-amber-primary">
              {stay.priceRange}
            </p>
            <p className="text-[11px] text-stone-soft">
              ⭐ {stay.rating} ({stay.reviews})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {stay.tags.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>

        {!compact && (
          <p className="text-sm text-stone-muted leading-relaxed mb-4 line-clamp-2">
            {stay.description}
          </p>
        )}

        {!compact && (
          <p className="text-[11px] text-stone-soft mb-4 line-clamp-1">
            {stay.amenities.slice(0, 4).join(" · ")}
          </p>
        )}

        {/* CTAs */}
        <div className="flex flex-wrap gap-2 mt-auto">
          <ContactButton
            label="WhatsApp Host"
            icon="💬"
            href={`https://wa.me/${stay.whatsapp.replace(/\D/g, "")}`}
            variant="whatsapp"
          />
          <ContactButton
            label="Call Host"
            icon="📞"
            href={`tel:${stay.whatsapp}`}
            variant="call"
          />
          {stay.instagram && (
            <ContactButton
              label="Instagram"
              icon="📸"
              href={`https://instagram.com/${stay.instagram.replace("@", "")}`}
              variant="instagram"
            />
          )}
          {stay.externalLink && (
            <ContactButton
              label="Visit Website"
              icon="🌐"
              href={stay.externalLink}
              variant="external"
            />
          )}
        </div>
      </div>
    </article>
  );
}
