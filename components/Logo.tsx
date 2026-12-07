import Link from "next/link";

type Variant = "lockup" | "stacked" | "mark";
type Tone = "colour" | "reverse" | "navy" | "white";

// Intrinsic sizes (from each SVG's viewBox) so the browser reserves the right space.
const SIZES: Record<Variant, { w: number; h: number; file: string }> = {
  lockup: { w: 480, h: 102, file: "horizontal" },
  stacked: { w: 225, h: 162, file: "stacked" },
  mark: { w: 106, h: 97, file: "mark" },
};

/**
 * TrustedOps logo. SVG files live in /public/brand/logo.
 * - variant: "lockup" (default, horizontal), "stacked" or "mark"
 * - tone: "colour" (light backgrounds, default), "reverse" (navy/dark backgrounds),
 *         "navy" (one-colour on light) or "white" (photos, teal, mid-tones)
 * - className: set the HEIGHT here (e.g. "h-8"); width follows automatically.
 * - href: pass null to render without a link (e.g. print headers).
 */
export function Logo({
  variant = "lockup",
  tone = "colour",
  className = "h-8",
  href = "/",
}: {
  variant?: Variant;
  tone?: Tone;
  className?: string;
  href?: string | null;
}) {
  const s = SIZES[variant];
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/logo/trustedops-${s.file}-${tone}.svg`}
      alt="TrustedOps"
      width={s.w}
      height={s.h}
      className={`${className} w-auto`}
    />
  );
  if (href === null) return img;
  return (
    <Link href={href} className="inline-flex items-center" aria-label="TrustedOps home">
      {img}
    </Link>
  );
}
