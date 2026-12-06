import { ICONS, type IconName } from "./icons";

export type { IconName };

export function Icon({ name, size = 20, strokeWidth = 1.75, label, className }: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  /** Give a label only when the icon carries meaning on its own. */
  label?: string;
  className?: string;
}) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: false };
  return (
    <svg
      className={["og-icon", className].filter(Boolean).join(" ")}
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
      width={size}
      {...a11y}
    />
  );
}
