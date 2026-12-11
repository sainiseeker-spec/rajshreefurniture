import type { IconKind } from "@/data/categories";

const paths: Record<IconKind, string[]> = {
  sofa: ["M12 28V20a4 4 0 014-4h32a4 4 0 014 4v8", "M8 28a4 4 0 014 4v4h40v-4a4 4 0 118 0v12H4V32a4 4 0 014-4z", "M12 44v4M52 44v4"],
  bed: ["M8 14v36", "M56 50V34a4 4 0 00-4-4H8", "M8 40h48", "M14 30v-6a3 3 0 013-3h10a3 3 0 013 3v6"],
  dining: ["M10 28h44", "M16 28v22M48 28v22", "M4 36v14M60 36v14", "M4 36h6M54 36h6"],
  wardrobe: ["M14 8h36v44H14z", "M32 8v44", "M27 30v4M37 30v4", "M18 52v4M46 52v4"],
  office: ["M8 34h48", "M12 34v16M52 34v16", "M22 10h20v14H22z", "M32 24v6M26 30h12"],
  custom: ["M12 52l4-12L44 12l8 8-28 28z", "M40 16l8 8"],
};

export default function FurnitureIcon({ kind, className = "" }: { kind: IconKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[kind].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
