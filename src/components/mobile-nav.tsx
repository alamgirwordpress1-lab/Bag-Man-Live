"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import type { MenuItem } from "@/lib/wordpress";

/**
 * Mobile navigation — hamburger opens a full-screen panel that
 * slides down from the top.
 *
 * The panel is rendered through a portal into document.body on
 * purpose: the header uses `backdrop-blur`, and any element with a
 * backdrop-filter becomes the containing block for its fixed-position
 * descendants. Without the portal the panel would be trapped inside
 * the header box instead of covering the viewport.
 *
 * Hover dropdowns don't work on touch, so nested items become
 * tap-to-expand accordions here. "mega" items are treated the same
 * as normal nested ones — a multi-column panel makes no sense on a
 * narrow screen.
 */
export function MobileNav({
  items,
  phone,
  tel,
}: {
  items: MenuItem[];
  phone: string;
  tel: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Portals need the DOM, which isn't there during SSR
  useEffect(() => {
    setMounted(true);
  }, []);

  // Stop the page scrolling behind the panel
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const panel = (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col bg-background transition-transform duration-300 ease-out ${
        open ? "translate-y-0" : "-translate-y-full"
      }`}
      aria-hidden={!open}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4">
        <p className="font-display text-lg uppercase">Menu</p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="flex size-10 items-center justify-center rounded-[var(--radius)] border border-border"
        >
          <X className="size-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5">
        <ul className="space-y-1">
          {items.map((item) => (
            <MobileItem key={item.id} item={item} onNavigate={() => setOpen(false)} />
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-border p-5">
        <a href={tel} className="btn-primary w-full justify-center text-base">
          <Phone className="size-4" /> {phone}
        </a>
      </div>
    </div>
  );

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="flex size-11 items-center justify-center rounded-[var(--radius)] border border-border"
      >
        <Menu className="size-6" />
      </button>

      {mounted && createPortal(panel, document.body)}
    </div>
  );
}

/* ---------- One row, recursive ---------- */

function MobileItem({
  item,
  onNavigate,
  depth = 0,
}: {
  item: MenuItem;
  onNavigate: () => void;
  depth?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = item.children.length > 0;
  const isExternal = item.path.startsWith("http");

  const label = (
    <span
      className="font-display text-lg uppercase tracking-wide"
      dangerouslySetInnerHTML={{ __html: item.title }}
    />
  );

  const indent = { paddingLeft: `${0.75 + depth * 1}rem` };

  if (!hasChildren) {
    return (
      <li>
        {isExternal ? (
          <a
            href={item.path}
            target={item.target ?? undefined}
            rel="noreferrer"
            onClick={onNavigate}
            className="block rounded-[var(--radius)] px-3 py-3.5 hover:bg-[var(--surface)]"
            style={indent}
          >
            {label}
          </a>
        ) : (
          <Link
            href={item.path}
            onClick={onNavigate}
            className="block rounded-[var(--radius)] px-3 py-3.5 hover:bg-[var(--surface)]"
            style={indent}
          >
            {label}
          </Link>
        )}
      </li>
    );
  }

  return (
    <li>
      <div className="flex items-center">
        <Link
          href={item.path}
          onClick={onNavigate}
          className="flex-1 rounded-[var(--radius)] px-3 py-3.5 hover:bg-[var(--surface)]"
          style={indent}
        >
          {label}
        </Link>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? "Collapse submenu" : "Expand submenu"}
          aria-expanded={expanded}
          className="flex size-11 shrink-0 items-center justify-center"
        >
          <ChevronDown
            className={`size-5 text-primary transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {expanded && (
        <ul className="space-y-1 border-l border-border pl-2">
          {item.children.map((child) => (
            <MobileItem key={child.id} item={child} onNavigate={onNavigate} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}
