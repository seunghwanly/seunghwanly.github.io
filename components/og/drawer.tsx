"use client";

/**
 * Orbit Glass `Drawer`: a `GlassSheet` panel on the right. It appears and
 * disappears at once, with no animation.
 * Modal dialog: focus moves in and stays inside, Esc / scrim / close button
 * call onClose, page scroll is locked, focus returns to the opener on close.
 */
import { type ReactNode, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { Button } from "./button";
import { GlassSheet } from "./glass-sheet";

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  eyebrow?: ReactNode;
  closeLabel: string;
  children?: ReactNode;
};

export function Drawer({ open, onClose, title, eyebrow, closeLabel, children }: DrawerProps) {
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => closeRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="og-dw">
      <div aria-hidden="true" className="og-dw-scrim" onClick={onClose} />
      <div aria-labelledby={titleId} aria-modal="true" className="og-dw-panel" ref={panel} role="dialog" tabIndex={-1}>
        <GlassSheet className="og-dw-sheet">
          <div className="og-dw-head">
            {eyebrow ? <p className="og-dw-eyebrow">{eyebrow}</p> : <span />}
            <Button icon="x" label={closeLabel} onClick={onClose} ref={closeRef} size="sm" variant="glass" />
          </div>
          <h2 className="og-dw-title" id={titleId}>
            {title}
          </h2>
          <div className="og-dw-body">{children}</div>
        </GlassSheet>
      </div>
    </div>,
    document.body,
  );
}
