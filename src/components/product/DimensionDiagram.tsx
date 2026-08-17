import type { ProductDimensions } from "@/lib/catalog";
import { formatDimensionsShort } from "@/lib/catalog";

export function DimensionDiagram({
  dimensions,
  className = "",
}: {
  dimensions: ProductDimensions;
  className?: string;
}) {
  const { widthCm, depthCm, heightCm, seatHeightCm, weightKg } = dimensions;

  return (
    <div className={`pointer-events-none ${className}`}>
      <svg viewBox="0 0 200 160" className="w-full h-full" aria-hidden>
        <rect x="40" y="30" width="120" height="70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.7" />
        <line x1="40" y1="110" x2="160" y2="110" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <line x1="40" y1="115" x2="40" y2="125" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <line x1="160" y1="115" x2="160" y2="125" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <text x="100" y="138" textAnchor="middle" className="fill-current text-[9px] font-medium" opacity="0.85">
          W {widthCm} cm
        </text>
        <line x1="25" y1="30" x2="25" y2="100" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <line x1="20" y1="30" x2="30" y2="30" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <line x1="20" y1="100" x2="30" y2="100" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <text x="12" y="68" textAnchor="middle" transform="rotate(-90 12 68)" className="fill-current text-[9px] font-medium" opacity="0.85">
          H {heightCm} cm
        </text>
        <line x1="170" y1="50" x2="185" y2="65" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <line x1="160" y1="100" x2="185" y2="65" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <text x="178" y="88" textAnchor="start" className="fill-current text-[8px] font-medium" opacity="0.85">
          D {depthCm}
        </text>
      </svg>
      <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-background/90 font-medium">
        {formatDimensionsShort(dimensions)}
      </p>
      {(seatHeightCm || weightKg) && (
        <p className="mt-1 text-center text-[9px] text-background/70">
          {seatHeightCm ? `Seat ${seatHeightCm} cm` : ""}
          {seatHeightCm && weightKg ? " · " : ""}
          {weightKg ? `${weightKg} kg` : ""}
        </p>
      )}
    </div>
  );
}
