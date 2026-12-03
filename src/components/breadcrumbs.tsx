import Link from "next/link";
import { IconChevronRight } from "@/components/icons";

/** Breadcrumbs (polish round): Home › … › current page, as a real
 *  nav with an ordered list; the current page is text, not a link.
 *  Also the visual twin of the BreadcrumbList JSON-LD where present. */
export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 text-[0.92rem] text-ink-soft">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1">
              {i > 0 ? <IconChevronRight className="h-4 w-4 text-ink-soft" /> : null}
              {last || !item.href
                ? <span aria-current={last ? "page" : undefined} className={last ? "font-semibold text-ink" : undefined}>{item.label}</span>
                : <Link className="touch inline-flex items-center rounded px-1 font-medium text-pine underline-offset-4 hover:underline" href={item.href}>{item.label}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
