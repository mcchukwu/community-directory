import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ResourceCard } from "@/components/ResourceCard";
import {
  getResourcesByLocation,
  locationFromSlug,
  locationToSlug,
  locations,
} from "@/data/resources";

interface LocationPageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((location) => ({ slug: locationToSlug(location) }));
}

export function generateMetadata({ params }: LocationPageProps): Metadata {
  const location = locationFromSlug(params.slug);

  if (!location) {
    return { title: "Location not found" };
  }

  return {
    title: `${location} resources`,
    description: `Community resources based in ${location}.`,
  };
}

export default function LocationPage({ params }: LocationPageProps) {
  const location = locationFromSlug(params.slug);

  if (!location) {
    notFound();
  }

  const matches = getResourcesByLocation(location);

  return (
    <main id="main-content" tabIndex={-1}>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: location }]}
      />

      <h1>{location}</h1>
      <p>
        {matches.length} {matches.length === 1 ? "resource" : "resources"} in
        this location.
      </p>

      <ul className="card-grid">
        {matches.map((resource) => (
          <ResourceCard key={resource.slug} resource={resource} />
        ))}
      </ul>
    </main>
  );
}
