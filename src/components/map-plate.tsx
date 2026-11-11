import { ArrowUpRight, MapPin } from "lucide-react";
import { practice } from "@/lib/site";

export function MapPlate() {
  return (
    <a
      href={practice.mapsUrl}
      target="_blank"
      rel="noreferrer"
      className="group relative block overflow-hidden rounded-2xl border border-sand bg-[#eee6d7] p-1"
      aria-label={`Directions to Dakota Family Smiles — ${practice.address.street}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#f2eadb]">
        <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0v40" fill="none" stroke="#d8c7ac" strokeOpacity="0.55" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="400" fill="#f2eadb" />
          <rect width="640" height="400" fill="url(#map-grid)" />
          <path d="M-20 300C120 250 180 320 330 250s170-40 330-110" fill="none" stroke="#a9c3b0" strokeWidth="34" opacity="0.55" />
          <path d="M-20 300C120 250 180 320 330 250s170-40 330-110" fill="none" stroke="#6f9180" strokeWidth="2" strokeDasharray="7 7" opacity="0.7" />
          <path d="M110 -20c30 90 20 160 60 220s100 90 120 220" fill="none" stroke="#fffaf2" strokeWidth="14" />
          <path d="M110 -20c30 90 20 160 60 220s100 90 120 220" fill="none" stroke="#d8c7ac" strokeWidth="1" />
          <path d="M430 -20c-20 100-10 190 40 250s120 110 140 190" fill="none" stroke="#fffaf2" strokeWidth="10" />
          <path d="M430 -20c-20 100-10 190 40 250s120 110 140 190" fill="none" stroke="#d8c7ac" strokeWidth="1" />
          <g fill="#123A32" opacity="0.14">
            <rect x="60" y="70" width="46" height="34" rx="3" />
            <rect x="122" y="70" width="34" height="34" rx="3" />
            <rect x="500" y="284" width="52" height="38" rx="3" />
            <rect x="470" y="190" width="30" height="30" rx="3" />
            <rect x="250" y="330" width="44" height="30" rx="3" />
          </g>
          <g transform="translate(388 196)">
            <circle r="30" fill="#BF5B36" opacity="0.14" />
            <circle r="17" fill="#BF5B36" />
            <circle r="6" fill="#F7F1E6" />
          </g>
          <text x="418" y="192" fontFamily="var(--font-outfit), sans-serif" fontSize="12" fontWeight="600" fill="#123A32">
            Dakota Family Smiles
          </text>
          <text x="418" y="208" fontFamily="var(--font-outfit), sans-serif" fontSize="10" fill="#66756E">
            Boulder Ridge Rd., #140
          </text>
          <text x="34" y="366" fontFamily="var(--font-outfit), sans-serif" fontSize="10" letterSpacing="2" fill="#66756E">
            BISMARCK · NORTH DAKOTA
          </text>
        </svg>
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-lg bg-paper/90 px-3 py-2 backdrop-blur">
          <span className="flex items-center gap-2 text-xs text-ink/70">
            <MapPin className="size-3.5 text-clay" />
            {practice.address.street}
          </span>
          <span className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-ink transition group-hover:text-clay">
            Directions <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </a>
  );
}
