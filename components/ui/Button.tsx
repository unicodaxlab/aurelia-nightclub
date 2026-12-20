import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-none font-medium uppercase tracking-[0.18em] transition-all duration-500 ease-lux select-none disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-ink shadow-[0_18px_50px_-18px_rgb(200_164_93/0.7)] hover:bg-[#d8b76f] hover:shadow-[0_22px_60px_-14px_rgb(200_164_93/0.85)]",
  outline: "border border-gold/50 text-white hover:border-gold hover:bg-gold/10",
  ghost: "text-fog hover:text-white hover:bg-white/5",
  light: "bg-white text-ink hover:bg-champagne",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[0.7rem]",
  md: "h-12 px-7 text-xs",
  lg: "h-14 px-9 text-[0.8rem]",
};

/** Sheen that sweeps across the button on hover. */
function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 ease-lux group-hover/btn:left-full group-hover/btn:opacity-100"
    />
  );
}

type Common = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Common & Omit<ComponentProps<"button">, "children">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {variant === "primary" && <Sheen />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  external,
  ...props
}: Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "children">) {
  const cls = cn(base, variants[variant], sizes[size], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props}>
        {variant === "primary" && <Sheen />}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...props}>
      {variant === "primary" && <Sheen />}
      {children}
    </Link>
  );
}
