import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Warm champagne colour grade so every stock photo sits in the brand palette. */
  tint?: "none" | "soft" | "deep";
};

/**
 * Brand-graded photo. Fills its (positioned) parent. Uses next/image for
 * responsive sizing, lazy loading and modern formats.
 */
export function Photo({ src, alt, sizes = "100vw", priority, className, imgClassName, tint = "soft" }: Props) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-forest", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imgClassName)}
      />
      {tint !== "none" && (
        <>
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 mix-blend-color",
              tint === "deep" ? "bg-[#3a2c14]/55" : "bg-[#3a2c14]/30",
            )}
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-emerald/25 mix-blend-multiply" />
        </>
      )}
    </div>
  );
}
