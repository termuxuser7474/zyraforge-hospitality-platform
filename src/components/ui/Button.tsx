import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "lagoon" | "brass" | "ivory" | "outline-lagoon" | "outline-ivory";

interface ButtonProps {
  href?: string;
  type?: "button" | "submit" | "reset";
  variant?: Variant;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  external?: boolean;
  disabled?: boolean;
}

const STYLES: Record<Variant, string> = {
  lagoon: "bg-lagoon text-cream border border-lagoon hover:bg-canopy hover:border-canopy",
  brass: "bg-brass text-cream border border-brass hover:bg-brass-dark hover:border-brass-dark",
  ivory: "bg-cream text-lagoon-deep border border-cream hover:bg-limestone hover:border-limestone",
  "outline-lagoon": "bg-transparent text-lagoon border border-lagoon/40 hover:bg-lagoon hover:text-cream",
  "outline-ivory": "bg-transparent text-cream border border-cream/65 hover:bg-cream hover:text-lagoon-deep",
};

export function Button({
  href,
  type = "button",
  variant = "lagoon",
  className = "",
  children,
  onClick,
  external = false,
  disabled = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] rounded-[2px] transition-colors duration-200 min-h-[48px] cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed";
  const cls = `${base} ${STYLES[variant]} ${className}`;

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

