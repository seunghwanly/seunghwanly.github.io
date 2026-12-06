import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { Icon, type IconName } from "./icon";

type Common = {
  variant?: "accent" | "glass" | "link";
  size?: "md" | "sm";
  className?: string;
};
/** Text OR one icon, never both. Icon-only buttons are round and need `label`. */
type Content = { children: ReactNode; icon?: never; label?: never } | { children?: never; icon: IconName; label: string };

type AsButton = Common & Content & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { href?: never; ref?: Ref<HTMLButtonElement> };
type AsLink = Common & Content & { href: string; external?: boolean; onClick?: never; ref?: Ref<HTMLAnchorElement> };

export function Button(props: AsButton | AsLink) {
  const { variant = "glass", size = "md", className, icon, label, children } = props;
  const iconOnly = !!icon && children == null;
  const cls = ["og-btn", `og-btn-${variant}`, size === "sm" && "og-btn-sm", iconOnly && "og-btn-icon", className].filter(Boolean).join(" ");
  const inner = iconOnly ? <Icon name={icon} size={size === "sm" ? 18 : 22} strokeWidth={2} /> : children;
  const a11y = iconOnly ? { "aria-label": label, title: label } : {};

  if ("href" in props && props.href) {
    const { href, external, ref } = props;
    return (
      <a className={cls} href={href} ref={ref} {...a11y} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, className: _c, icon: _i, label: _l, children: _ch, ...rest } = props as AsButton;
  return (
    <button className={cls} type="button" {...a11y} {...rest}>
      {inner}
    </button>
  );
}
