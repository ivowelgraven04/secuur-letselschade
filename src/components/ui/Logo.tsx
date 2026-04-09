"use client";

interface LogoProps {
  className?: string;
  variant?: "full" | "icon";
  color?: string;
}

export default function Logo({
  className = "",
  variant = "full",
  color = "#1187C7",
}: LogoProps) {
  const icon = (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={variant === "icon" ? className : "h-full w-auto"}
    >
      {/* Circle */}
      <ellipse
        cx="60"
        cy="62"
        rx="52"
        ry="52"
        stroke={color}
        strokeWidth="3.5"
        fill="none"
      />
      {/* Head */}
      <circle cx="60" cy="30" r="14" stroke={color} strokeWidth="3.5" fill="none" />
      {/* Bandage across head */}
      <line x1="47" y1="26" x2="73" y2="26" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="53" y1="20" x2="60" y2="26" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="67" y1="20" x2="60" y2="26" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {/* Body / Torso */}
      <path
        d="M36 56 L36 100 L84 100 L84 56"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Arm sling - diagonal strap */}
      <line x1="50" y1="56" x2="72" y2="88" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      {/* Arm sling - horizontal support */}
      <line x1="36" y1="78" x2="56" y2="78" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      {/* Sling pouch */}
      <path
        d="M44 78 L44 90 L56 90 L56 78"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Thumb up */}
      <line x1="48" y1="90" x2="48" y2="96" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );

  if (variant === "icon") return icon;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="h-10 w-auto flex-shrink-0">{icon}</div>
      <div className="flex flex-col leading-none">
        <span
          className="text-[22px] font-extrabold tracking-tight"
          style={{ color, fontFamily: "var(--font-heading)" }}
        >
          SECUUR
        </span>
        <span
          className="text-[13px] font-bold tracking-[0.08em]"
          style={{ color, fontFamily: "var(--font-heading)" }}
        >
          LETSELSCHADE
        </span>
      </div>
    </div>
  );
}
