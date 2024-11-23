import type { Metadata } from "next";
import Link from "next/link";
import { FilterBar } from "@/components/FilterBar";
import { ResourceCard } from "@/components/ResourceCard";
import {
  categories,
  filterResources,
  getResources,
  PAGE_SIZE,
  paginateResources,
  sortResources,
  type Category,
} from "@/data/resources";
import {
  describeResourceQuery,
  parseResourceQuery,
  resourceQueryHref,
  type SearchParams,
} from "@/lib/resource-query";

export const metadata: Metadata = {
  description:
    "Browse fictional community resources by category and location, with contact details and opening information.",
};

interface HomePageProps {
  searchParams: SearchParams;
}

export default function Home({ searchParams }: HomePageProps) {
  const all = getResources();
  const current = parseResourceQuery(searchParams);
  const matches = filterResources(all, current);
  const sorted = sortResources(matches, current.sort);
  const page = paginateResources(sorted, current.page);
  const summary = describeResourceQuery(current);
  const rangeStart = page.total === 0 ? 0 : (page.page - 1) * PAGE_SIZE + 1;
  const rangeEnd = rangeStart + page.items.length - 1;
  const categoryCounts = Object.fromEntries(
    categories.map((category) => [
      category,
      filterResources(all, {
        query: current.query,
        category,
        location: current.location,
      }).length,
    ])
  ) as Record<Category, number>;
  const allCount = filterResources(all, {
    query: current.query,
    location: current.location,
  }).length;

  return (
    <main id="main-content" tabIndex={-1}>
      <h1>Community Directory</h1>
      <p>{all.length} community resources, all fictional sample data.</p>

      <FilterBar
        allCount={allCount}
        categoryCounts={categoryCounts}
        current={current}
      />

      {page.total > 0 && (
        <p className="results-count" role="status">
          {page.total === 1
            ? "Showing 1 of 1 resource"
            : `Showing ${rangeStart}–${rangeEnd} of ${page.total} resources`}
        </p>
      )}

      {page.items.length > 0 && (
        <ul className="card-grid">
          {page.items.map((resource) => (
            <ResourceCard key={resource.slug} resource={resource} />
          ))}
        </ul>
      )}

      {sorted.length === 0 && (
        <section className="empty-state" aria-labelledby="empty-heading">
          <h2 id="empty-heading">No resources match</h2>
          <p>
            Nothing matches {summary || "the current filters"}. Try a
            different word, or use Clear filters to see every resource.
          </p>
        </section>
      )}

      {page.totalPages > 1 && (
        <nav className="pagination" aria-label="Result pages">
          {page.page > 1 ? (
            <Link href={resourceQueryHref({ ...current, page: page.page - 1 })}>
              Previous
            </Link>
          ) : (
            <span aria-disabled="true">Previous</span>
          )}
          <p>
            Page {page.page} of {page.totalPages}
          </p>
          {page.page < page.totalPages ? (
            <Link href={resourceQueryHref({ ...current, page: page.page + 1 })}>
              Next
            </Link>
          ) : (
            <span aria-disabled="true">Next</span>
          )}
        </nav>
      )}
    </main>
  );
}
