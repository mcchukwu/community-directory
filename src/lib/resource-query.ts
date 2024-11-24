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

export type PageItem = number | "ellipsis";

export function pageItems(page: number, totalPages: number): PageItem[] {
  const total = Math.max(1, Math.trunc(totalPages) || 1);
  const current = Math.min(Math.max(Math.trunc(page) || 1, 1), total);

  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const shown = new Set<number>([1, total, current]);
  if (current > 1) shown.add(current - 1);
  if (current < total) shown.add(current + 1);

  const numbers = Array.from(shown).sort((a, b) => a - b);
  const items: PageItem[] = [];

  numbers.forEach((number, index) => {
    if (index > 0 && number - numbers[index - 1] > 1) {
      items.push("ellipsis");
    }
    items.push(number);
  });

  return items;
}

export function describeResourceQuery(query: ResourceQuery): string {
  const parts: string[] = [];

  if (query.query) parts.push(`"${query.query}"`);
  if (query.category !== "All") parts.push(query.category);
  if (query.location !== "All") parts.push(query.location);

  return parts.join(", ");
}
