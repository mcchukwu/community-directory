"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  categories,
  locations,
  type Location,
  type SortOrder,
} from "@/data/resources";
import {
  hasActiveFilters,
  resourceQueryHref,
  type ResourceQuery,
} from "@/lib/resource-query";

interface FilterBarProps {
  current: ResourceQuery;
}

export function FilterBar({ current }: FilterBarProps) {
  const router = useRouter();
  const [term, setTerm] = useState(current.query);

  useEffect(() => {
    setTerm(current.query);
  }, [current.query]);

  function go(next: Partial<ResourceQuery>) {
    router.push(resourceQueryHref({ ...current, page: 1, ...next }));
  }

  return (
    <form
      aria-label="Search and filter resources"
      className="filters"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        go({ query: term.trim() });
      }}
    >
      <div className="search-row">
        <label htmlFor="resource-search">Search resources</label>
        <div className="search-control">
          <input
            id="resource-search"
            type="search"
            value={term}
            placeholder="Name or description"
            onChange={(event) => setTerm(event.target.value)}
          />
          <button type="submit">Search</button>
        </div>
      </div>

      <div className="filter-controls">
        <fieldset className="chip-group">
          <legend>Category</legend>
          <button
            type="button"
            aria-current={current.category === "All" ? "true" : undefined}
            aria-pressed={current.category === "All"}
            onClick={() => go({ category: "All" })}
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-current={current.category === item ? "true" : undefined}
              aria-pressed={current.category === item}
              onClick={() => go({ category: item })}
            >
              {item}
            </button>
          ))}
        </fieldset>

        <div className="select-row">
          <label htmlFor="location-filter">Location</label>
          <select
            id="location-filter"
            value={current.location}
            onChange={(event) =>
              go({ location: event.target.value as Location | "All" })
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
            value={current.sort}
            onChange={(event) =>
              go({ sort: event.target.value as SortOrder })
            }
          >
            <option value="name-asc">Name A–Z</option>
            <option value="name-desc">Name Z–A</option>
          </select>
        </div>
      </div>

      {hasActiveFilters(current) && (
        <p className="filter-actions">
          <Link className="clear-filters" href="/">
            Clear filters
          </Link>
        </p>
      )}
    </form>
  );
}
