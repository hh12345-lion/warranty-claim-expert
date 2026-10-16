import Image from "next/image";
import type { Photo } from "@/lib/photos";

/** Horizontal logo supplied for light backgrounds. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/logo.svg" alt="Warranty Claim Expert" width={935} height={212} className={className} />
  );
}

/** Horizontal logo supplied for dark backgrounds. */
export function LogoLight({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/logo-light.svg" alt="Warranty Claim Expert" width={935} height={212} className={className} />
  );
}

/** The padlock monogram, drawn inline so it can sit on any surface. */
export function Mark({ className = "", tone = "brand" }: { className?: string; tone?: "brand" | "light" }) {
  const slate = tone === "light" ? "#FFEAC5" : "#485064";
  const rust = "#A24617";
  return (
    <svg viewBox="0 0 337 498" className={className} aria-hidden="true" focusable="false">
      <path
        d="M315.259 172.369H250.809C250.809 116.119 215.104 70.3513 171.208 70.3513C127.311 70.3513 91.6059 116.111 91.6059 172.369H27.1562C27.1562 127.094 41.6845 84.3378 68.057 51.9734C81.2063 35.8364 96.6128 23.1221 113.842 14.1835C131.99 4.77709 151.287 0 171.208 0C191.129 0 210.426 4.77709 228.574 14.1917C245.802 23.1303 261.209 35.8446 274.358 51.9816C300.731 84.346 315.259 127.102 315.259 172.377V172.369Z"
        fill={slate}
      />
      <path d="M248.773 186.328H336.255V317.238H306.238C274.497 317.238 248.773 291.506 248.773 259.774V186.328Z" fill={rust} />
      <path d="M171.211 497.559V428.291C171.211 377.598 212.309 336.5 263.002 336.5H336.259C336.259 336.5 340.707 426.304 171.211 497.567V497.559Z" fill={slate} />
      <path d="M149.453 487.56V283.18H1.87256C1.87256 283.18 -27.8406 421.896 149.453 487.56Z" fill={rust} />
      <path
        d="M171.204 361.48C174.979 345.876 191.519 336.618 205.333 331.291C213.689 328.065 227.429 316.294 227.429 305.862V233.631C227.429 207.505 206.252 186.328 180.126 186.328H11.4584C5.13004 186.328 0 191.458 0 197.787V261.218H129.088C152.35 261.218 171.204 280.072 171.204 303.334V361.48Z"
        fill={slate}
      />
    </svg>
  );
}

/**
 * A photograph framed by the brand: the arched top of the padlock shackle, with the rust tab
 * of the monogram tucked against one corner.
 */
export function ArchPhoto({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 45vw, 100vw",
  priority = false,
  ratio = "aspect-[4/5]",
  tab = "right",
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  priority?: boolean;
  ratio?: string;
  tab?: "left" | "right";
}) {
  return (
    <figure className={`relative ${className}`}>
      <div className={`arch-frame relative overflow-hidden bg-cream ${ratio}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      <span
        aria-hidden="true"
        className={`lock-tab absolute -bottom-4 h-16 w-14 sm:h-20 sm:w-16 ${
          tab === "right" ? "-right-3 sm:-right-5" : "-left-3 sm:-left-5 scale-x-[-1]"
        }`}
      />
    </figure>
  );
}
