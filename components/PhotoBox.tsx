import Image from "next/image";
import type { IconKind } from "@/data/categories";
import FurnitureIcon from "./FurnitureIcon";

const tones = [
  "from-[#E9DCC5] to-[#D9C4A0]",
  "from-[#E4E0CF] to-[#C9CFAE]",
  "from-[#EFD9C9] to-[#DDB89C]",
  "from-[#E6DDD0] to-[#CDBBA3]",
];

/** Shows a real photo when `src` is given, otherwise a clearly labelled placeholder. */
export default function PhotoBox({
  src,
  alt,
  icon = "sofa",
  tone = 0,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}: {
  src?: string;
  alt: string;
  icon?: IconKind;
  tone?: number;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt} (photo placeholder)`}
          className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${
            tones[tone % tones.length]
          } text-walnut/60 transition duration-700 ease-out group-hover:scale-105`}
        >
          <FurnitureIcon kind={icon} className="h-14 w-14 sm:h-16 sm:w-16" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Photo placeholder</span>
        </div>
      )}
    </div>
  );
}
