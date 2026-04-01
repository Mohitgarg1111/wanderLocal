"use client";

import { ContactButton } from "@/components/ui/ContactButton";
import type { Stay } from "@/types";

interface StayContactPanelProps {
  stay: Stay;
  destinationName?: string;
}

export function StayContactPanel({
  stay,
  destinationName,
}: StayContactPanelProps) {
  const firstName = stay.host.split(" ")[0];

  return (
    <div className="flex flex-col gap-3">
      {/* Disclaimer */}
      <div className="bg-amber-primary/8 border border-amber-primary/20 rounded-xl p-3.5">
        <p className="text-[12px] text-stone-muted leading-relaxed">
          <strong className="text-amber-dark">Booking notice:</strong>{" "}
          WanderLocal is a discovery platform only. Contact hosts directly — no
          fees, no intermediary.
        </p>
      </div>

      <ContactButton
        label={`WhatsApp ${firstName}`}
        icon="💬"
        href={`https://wa.me/${stay.whatsapp.replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(stay.host)}%2C%20I%20found%20${encodeURIComponent(stay.name)}%20on%20WanderLocal.`}
        variant="whatsapp"
        className="w-full justify-center"
      />
      <ContactButton
        label={`Call ${firstName}`}
        icon="📞"
        href={`tel:${stay.whatsapp}`}
        variant="call"
        className="w-full justify-center"
      />
      {stay.instagram && (
        <ContactButton
          label="Instagram"
          icon="📸"
          href={`https://instagram.com/${stay.instagram.replace("@", "")}`}
          variant="instagram"
          className="w-full justify-center"
        />
      )}
      {stay.externalLink && (
        <ContactButton
          label="Visit Website"
          icon="🌐"
          href={stay.externalLink}
          variant="external"
          className="w-full justify-center"
        />
      )}
      {destinationName && (
        <ContactButton
          label="Find on Maps"
          icon="📍"
          href={`https://www.google.com/maps/search/${encodeURIComponent(
            stay.name + " " + destinationName
          )}`}
          variant="maps"
          className="w-full justify-center"
        />
      )}
    </div>
  );
}
