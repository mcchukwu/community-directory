import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ResourceCard } from "@/components/ResourceCard";
import {
  categories,
  categoryFromSlug,
  categoryToSlug,
  getResourcesByCategory,
} from "@/data/resources";

interface CategoryPageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: categoryToSlug(category) }));
}

export function generateMetadata({ params }: CategoryPageProps): Metadata {
  const category = categoryFromSlug(params.slug);

  if (!category) {
    return { title: "Category not found" };
  }

  return {
    title: `${category} resources`,
    description: `Community resources listed under ${category}.`,
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categoryFromSlug(params.slug);

  if (!category) {
    notFound();
  }

  const matches = getResourcesByCategory(category);

  return (
    <main id="main-content" tabIndex={-1}>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: category }]}
      />

      <h1>{category}</h1>
      <p>
        {matches.length} {matches.length === 1 ? "resource" : "resources"} in
        this category.
      </p>

      <ul className="card-grid">
        {matches.map((resource) => (
          <ResourceCard key={resource.slug} resource={resource} />
        ))}
      </ul>
    </main>
  );
}
