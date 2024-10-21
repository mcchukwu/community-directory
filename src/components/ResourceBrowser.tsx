"use client";

import { useMemo, useState } from "react";
import { ResourceCard } from "@/components/ResourceCard";
import type { Category, LocationName, Resource } from "@/data/resources";

const categories: Category[] = [
  "Food",
  "Education",
  "Health",
  "Arts",
  "Sports",
  "Support",
];

const locations: LocationName[] = [
  "Alder Park",
  "Millbrook",
  "Southgate",
  "Harbour View",
];

const PAGE_SIZE = 6;

type SortOrder = "name-asc" | "name-desc";

interface ResourceBrowserProps {
  resources: Resource[];
}

export function ResourceBrowser({ resources }: ResourceBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [location, setLocation] = useState<LocationName | "All">("All");
  const [sort, setSort] = useState<SortOrder>("name-asc");
  const [page, setPage] = useState(1);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesCategory =
        category === "All" || resource.category === category;
      const matchesLocation =
        location === "All" || resource.location === location;
      const matchesQuery =
        term === "" ||
        resource.name.toLowerCase().includes(term) ||
        resource.description.toLowerCase().includes(term);

      return matchesCategory && matchesLocation && matchesQuery;
    });
  }, [resources, query, category, location]);

  const sorted = useMemo(() => {
    const direction = sort === "name-asc" ? 1 : -1;

    return [...visible].sort(
      (a, b) => a.name.localeCompare(b.name) * direction
    );
  }, [visible, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = sorted.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  function changeCategory(value: Category | "All") {
    setCategory(value);
    setPage(1);
  }

  function changeLocation(value: LocationName | "All") {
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
              aria-pressed={category === "All"}
              onClick={() => changeCategory("All")}
            >
              All
            </button>
            {categories.map((item) => (
              <button
                key={item}
                type="button"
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
                changeLocation(event.target.value as LocationName | "All")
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
