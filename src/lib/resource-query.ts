import {
  categoryFromSlug,
  categoryToSlug,
  DEFAULT_SORT,
  isSortOrder,
  locationFromSlug,
  locationToSlug,
  type Category,
  type Location,
  type SortOrder,
} from "@/data/resources";

export interface ResourceQuery {
  query: string;
  category: Category | "All";
  location: Location | "All";
  sort: SortOrder;
  page: number;
}

export type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function parseResourceQuery(params: SearchParams): ResourceQuery {
  const page = Number.parseInt(first(params.page), 10);
  const sort = first(params.sort);

  return {
    query: first(params.q).trim(),
    category: categoryFromSlug(first(params.category)) ?? "All",
    location: locationFromSlug(first(params.location)) ?? "All",
    sort: isSortOrder(sort) ? sort : DEFAULT_SORT,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function resourceQueryHref(query: ResourceQuery): string {
  const params = new URLSearchParams();

  if (query.query) params.set("q", query.query);
  if (query.category !== "All") {
    params.set("category", categoryToSlug(query.category));
  }
  if (query.location !== "All") {
    params.set("location", locationToSlug(query.location));
  }
  if (query.sort !== DEFAULT_SORT) params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));

  const search = params.toString();

  return search ? `/?${search}` : "/";
}

export function hasActiveFilters(query: ResourceQuery): boolean {
  return (
    query.query !== "" ||
    query.category !== "All" ||
    query.location !== "All" ||
    query.sort !== DEFAULT_SORT
  );
}

export function describeResourceQuery(query: ResourceQuery): string {
  const parts: string[] = [];

  if (query.query) parts.push(`"${query.query}"`);
  if (query.category !== "All") parts.push(query.category);
  if (query.location !== "All") parts.push(query.location);

  return parts.join(", ");
}
