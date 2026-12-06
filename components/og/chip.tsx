import type { ReactNode } from "react";

export function Chip({ variant = "soft", size = "md", children }: { variant?: "soft" | "accent" | "glass"; size?: "md" | "sm"; children: ReactNode }) {
  return <span className={["og-chip", variant !== "soft" && `og-chip-${variant}`, size === "sm" && "og-chip-sm"].filter(Boolean).join(" ")}>{children}</span>;
}

export function ChipGroup({ items, variant, size, label }: { items: string[]; variant?: "soft" | "accent" | "glass"; size?: "md" | "sm"; label?: string }) {
  return (
    <ul aria-label={label} className="og-chips">
      {items.map((t) => (
        <li key={t}>
          <Chip size={size} variant={variant}>{t}</Chip>
        </li>
      ))}
    </ul>
  );
}
