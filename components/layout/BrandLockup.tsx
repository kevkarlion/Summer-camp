import Image from "next/image";
import Link from "next/link";

type BrandLockupProps = {
  ariaLabel: string;
  priority?: boolean;
  variant: "header" | "footer";
};

export function BrandLockup({ ariaLabel, priority = false, variant }: BrandLockupProps) {
  return (
    <Link
      href="/"
      className={`brand-lockup brand-lockup--${variant}`}
      aria-label={ariaLabel}
    >
      <Image
        src="/logo-navbar.png"
        alt=""
        width={1261}
        height={1247}
        sizes="64px"
        className="brand-lockup__mark"
        priority={priority}
      />
      <span className="brand-lockup__wordmark" aria-hidden="true">
        <span className="brand-lockup__primary">PATAGONIA</span>
        <span className="brand-lockup__secondary">SUMMER CAMP</span>
        <span className="brand-lockup__tagline">Explore Beyond</span>
      </span>
    </Link>
  );
}
