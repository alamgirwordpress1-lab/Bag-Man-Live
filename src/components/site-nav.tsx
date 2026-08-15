import Link from "next/link";
import type { MenuItem } from "@/lib/wordpress";

/**
 * Renders a WordPress menu tree of any depth.
 *
 * - Items flagged "mega" in WordPress render their children as a
 *   wide multi-column panel (column count set per item in wp-admin).
 * - Everything else renders as a normal nested dropdown, recursing
 *   as deep as the menu goes.
 * - Hover/focus behaviour is pure CSS, so this stays a Server
 *   Component — no "use client", no hydration cost.
 */
export function SiteNav({
  items,
  className = "flex items-center gap-6",
}: {
  items: MenuItem[];
  className?: string;
}) {
  if (!items.length) return null;

  return (
    <nav className={className}>
      {items.map((item) => (
        <TopLevelItem key={item.id} item={item} />
      ))}
    </nav>
  );
}

/* ---------- Top level ---------- */

function TopLevelItem({ item }: { item: MenuItem }) {
  const hasChildren = item.children.length > 0;

  if (!hasChildren) {
    return <ItemLink item={item} />;
  }

  return (
    <div className="group relative">
      <ItemLink item={item} />

      {item.mega ? <MegaPanel item={item} /> : <DropdownPanel items={item.children} />}
    </div>
  );
}

/* ---------- Mega panel ---------- */

const COLUMN_CLASS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

function MegaPanel({ item }: { item: MenuItem }) {
  const cols = COLUMN_CLASS[item.columns] ?? "grid-cols-2";

  return (
    <div className="invisible absolute left-1/2 top-full z-50 w-[min(56rem,90vw)] -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
      <div
        className={`grid ${cols} gap-6 rounded-[var(--radius)] border border-border bg-card p-6 shadow-xl`}
      >
        {item.children.map((group) => (
          <div key={group.id}>
            {/* A child WITH children becomes a column heading */}
            {group.children.length > 0 ? (
              <>
                <p className="font-display text-sm uppercase tracking-wide text-primary">
                  <span dangerouslySetInnerHTML={{ __html: group.title }} />
                </p>
                {group.description && (
                  <p className="mt-1 text-xs text-muted-foreground">{group.description}</p>
                )}
                <ul className="mt-3 space-y-2">
                  {group.children.map((leaf) => (
                    <li key={leaf.id}>
                      <ItemLink item={leaf} className="text-sm" />
                      {leaf.description && (
                        <p className="text-xs text-muted-foreground">{leaf.description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <ItemLink item={group} />
                {group.description && (
                  <p className="mt-1 text-xs text-muted-foreground">{group.description}</p>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Normal dropdown (recurses to any depth) ---------- */

function DropdownPanel({ items }: { items: MenuItem[] }) {
  return (
    <div className="invisible absolute left-0 top-full z-50 min-w-52 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
      <ul className="rounded-[var(--radius)] border border-border bg-card p-2 shadow-lg">
        {items.map((child) => (
          <SubItem key={child.id} item={child} />
        ))}
      </ul>
    </div>
  );
}

function SubItem({ item }: { item: MenuItem }) {
  const hasChildren = item.children.length > 0;

  if (!hasChildren) {
    return (
      <li className="px-3 py-2">
        <ItemLink item={item} className="text-sm" />
      </li>
    );
  }

  // Nested level — opens to the side
  return (
    <li className="group/sub relative px-3 py-2">
      <ItemLink item={item} className="text-sm" />
      <div className="invisible absolute left-full top-0 z-50 min-w-52 pl-2 opacity-0 transition-all group-hover/sub:visible group-hover/sub:opacity-100">
        <ul className="rounded-[var(--radius)] border border-border bg-card p-2 shadow-lg">
          {item.children.map((child) => (
            <SubItem key={child.id} item={child} />
          ))}
        </ul>
      </div>
    </li>
  );
}

/* ---------- Link ---------- */

function ItemLink({ item, className = "" }: { item: MenuItem; className?: string }) {
  const isExternal = item.path.startsWith("http");

  const label = (
    <span
      className={`font-display uppercase tracking-wide transition-colors hover:text-primary ${className || "text-sm"}`}
      dangerouslySetInnerHTML={{ __html: item.title }}
    />
  );

  if (isExternal) {
    return (
      <a href={item.path} target={item.target ?? undefined} rel="noreferrer">
        {label}
      </a>
    );
  }

  return <Link href={item.path}>{label}</Link>;
}
