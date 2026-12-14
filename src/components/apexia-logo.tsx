import { cn } from "@/lib/utils";

interface ApexiaLogoProps {
  className?: string;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}

export function ApexiaLogo({
  className,
  showTagline = false,
  size = "md",
}: ApexiaLogoProps) {
  const iconSize = size === "sm" ? 22 : size === "lg" ? 30 : 26;
  const textSize =
    size === "sm"
      ? "text-base tracking-[0.14em]"
      : size === "lg"
        ? "text-2xl tracking-[0.14em]"
        : "text-lg tracking-[0.14em]";

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="26"
          height="26"
          rx="6"
          fill="#151921"
          stroke="#262C3A"
          strokeWidth="1.5"
        />
        <path
          d="M7.5 20.5L14 6.5L20.5 20.5"
          stroke="#F3F4F6"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.8 16.5L14 13.3L17.2 16.5"
          stroke="#10B981"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col">
        <span
          className={cn(
            "font-display font-bold leading-none text-[#F3F4F6]",
            textSize
          )}
        >
          APEXIA
        </span>
        {showTagline ? (
          <span className="mt-1 text-[11px] tracking-wide text-[#9CA3AF]">
            Inteligência aplicada à sua evolução física
          </span>
        ) : null}
      </div>
    </div>
  );
}
