"use client";

import { useMemo, useState } from "react";
import { ResourceCard } from "@/components/ResourceCard";
import {
  categories,
  filterResources,
  locations,
  paginateResources,
  sortResources,
  type Category,
  type Location,
  type Resource,
  type SortOrder,
} from "@/data/resources";

interface ResourceBrowserProps {
  resources: Resource[];
}

export function ResourceBrowser({ resources }: ResourceBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [location, setLocation] = useState<Location | "All">("All");
  const [sort, setSort] = useState<SortOrder>("name-asc");
  const [page, setPage] = useState(1);

  const visible = useMemo(
    () => filterResources(resources, { query, category, location }),
    [resources, query, category, location]
  );

  const sorted = useMemo(() => sortResources(visible, sort), [visible, sort]);

  const {
    items: pageItems,
    page: currentPage,
    totalPages,
  } = paginateResources(sorted, page);

  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  function changeCategory(value: Category | "All") {
    setCategory(value);
    setPage(1);
  }

  function changeLocation(value: Location | "All") {
    setLocation(value);
    setPage(1);
  }

  function resetFilters() {
    setQuery("");
    setCategory("All");
    setLocation("All");
    setPage(1);
  }

  function describeFilters() {
    const parts: string[] = [];

    if (query.trim()) parts.push(`"${query.trim()}"`);
    if (category !== "All") parts.push(category);
    if (location !== "All") parts.push(location);

    return parts.join(", ");
  }

  return (
    <>
      <form
        aria-label="Search and filter resources"
        className="filters"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="search-row">
          <label htmlFor="resource-search">Search resources</label>
          <input
            id="resource-search"
            type="search"
            value={query}
            placeholder="Name or description"
            onChange={(event) => changeQuery(event.target.value)}
          />
        </div>

        <div className="filter-controls">
          <fieldset className="chip-group">
            <legend>Category</legend>
            <button
              type="button"
              aria-current={category === "All" ? "true" : undefined}
              aria-pressed={category === "All"}
              onClick={() => changeCategory("All")}
            >
              All
            </button>
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-current={category === item ? "true" : undefined}
                aria-pressed={category === item}
                onClick={() => changeCategory(item)}
              >
                {item}
              </button>
            ))}
          </fieldset>

          <div className="select-row">
            <label htmlFor="location-filter">Location</label>
            <select
              id="location-filter"
              value={location}
              onChange={(event) =>
                changeLocation(event.target.value as Location | "All")
              }
            >
              <option value="All">All locations</option>
              {locations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="select-row">
            <label htmlFor="sort-order">Sort by</label>
            <select
              id="sort-order"
              value={sort}
              onChange={(event) => {
                setSort(event.target.value as SortOrder);
                setPage(1);
              }}
            >
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
            </select>
          </div>
        </div>
      </form>

      <ul className="card-grid">
        {pageItems.map((resource) => (
          <ResourceCard key={resource.slug} resource={resource} />
        ))}
      </ul>

      {sorted.length === 0 && (
        <section className="empty-state" aria-labelledby="empty-heading">
          <h2 id="empty-heading">No resources match</h2>
          <p>
            Nothing matches {describeFilters()}. Try a different word, or clear
            the filters to see every resource.
          </p>
          <button type="button" onClick={resetFilters}>
            Clear filters
          </button>
        </section>
      )}

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Result pages">
          <button
            type="button"
            onClick={() => setPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <p>
            Page {currentPage} of {totalPages}
          </p>
          <button
            type="button"
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </nav>
      )}
    </>
  );
}
