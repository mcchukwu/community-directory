"use client";

import { useMemo, useState } from "react";
import { ResourceCard } from "@/components/ResourceCard";
import type { Category, Resource } from "@/data/resources";

const categories: Category[] = [
  "Food",
  "Education",
  "Health",
  "Arts",
  "Sports",
  "Support",
];

interface ResourceBrowserProps {
  resources: Resource[];
}

export function ResourceBrowser({ resources }: ResourceBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesCategory =
        category === "All" || resource.category === category;
      const matchesQuery =
        term === "" ||
        resource.name.toLowerCase().includes(term) ||
        resource.description.toLowerCase().includes(term);

      return matchesCategory && matchesQuery;
    });
  }, [resources, query, category]);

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
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <fieldset className="chip-group">
          <legend>Category</legend>
          <button
            type="button"
            aria-pressed={category === "All"}
            onClick={() => setCategory("All")}
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </fieldset>
      </form>

      <ul className="card-grid">
        {visible.map((resource) => (
          <ResourceCard key={resource.slug} resource={resource} />
        ))}
      </ul>
    </>
  );
}
