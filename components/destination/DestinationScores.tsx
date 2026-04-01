import { ScoreBar } from "@/components/ui/ScoreBar";
import { getCrowdLabel, getScoreColor } from "@/lib/utils";
import type { Destination } from "@/types";

interface Props {
  destination: Destination;
}

export function DestinationScores({ destination: d }: Props) {
  const scores = [
    {
      label: `Crowd Level · ${getCrowdLabel(d.crowdLevel)}`,
      value: d.crowdLevel,
      type: "crowd" as const,
    },
    {
      label: "Remote Score",
      value: d.remoteScore,
      type: "remote" as const,
    },
    {
      label: "Authenticity",
      value: d.authenticityScore,
      type: "authenticity" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {scores.map((s) => (
        <div
          key={s.label}
          className="bg-white rounded-xl px-5 py-4 border border-brand-200"
        >
          <p className="text-[11px] font-semibold text-stone-soft uppercase tracking-wide mb-2.5">
            {s.label}
          </p>
          <ScoreBar
            value={s.value}
            color={getScoreColor(s.type, s.value)}
            label={String(s.value)}
          />
        </div>
      ))}
    </div>
  );
}
