import Link from "next/link";
import { JsonLd } from "@/components/internal/JsonLd";
import { absoluteUrl } from "@/lib/seo";

type BreadcrumbItem = Readonly<{
  label: string;
  href?: string;
}>;

type BreadcrumbsProps = Readonly<{
  items: readonly BreadcrumbItem[];
  currentPath?: string;
}>;

export function Breadcrumbs({ items, currentPath }: BreadcrumbsProps) {
  const url = currentPath ? absoluteUrl(currentPath) : undefined;
  return (
    <nav className="breadcrumbs" aria-label="Navegação estrutural">
      {url ? <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: index === items.length - 1 ? url : absoluteUrl(item.href ?? "/"),
        })),
      }} /> : null}
      <div className="container">
        <ol className="breadcrumbs__list">
          {items.map((item, index) => {
            const isCurrent = index === items.length - 1;

            return (
              <li className="breadcrumbs__item" key={item.label}>
                {item.href && !isCurrent ? (
                  <Link href={item.href}>{item.label}</Link>
                ) : (
                  <span aria-current={isCurrent ? "page" : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
