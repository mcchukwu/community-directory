import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ResourceCard } from "@/components/ResourceCard";
import {
  categoryToSlug,
  getRelatedResources,
  getResource,
  locationToSlug,
  resources,
} from "@/data/resources";

interface ResourcePageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export function generateMetadata({ params }: ResourcePageProps): Metadata {
  const resource = getResource(params.slug);

  if (!resource) {
    return { title: "Resource not found" };
  }

  const path = `/resources/${resource.slug}`;

  return {
    title: resource.name,
    description: resource.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: resource.name,
      description: resource.description,
      url: path,
      siteName: "Community Directory",
    },
  };
}

export default function ResourcePage({ params }: ResourcePageProps) {
  const resource = getResource(params.slug);

  if (!resource) {
    notFound();
  }

  const related = getRelatedResources(resource);

  return (
    <main id="main-content" tabIndex={-1}>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          {
            label: resource.category,
            href: `/categories/${categoryToSlug(resource.category)}`,
          },
          { label: resource.name },
        ]}
      />

      <h1>{resource.name}</h1>
      <p className="resource-meta">
        <Link href={`/categories/${categoryToSlug(resource.category)}`}>
          {resource.category}
        </Link>{" "}
        <span aria-hidden="true">·</span>{" "}
        <Link href={`/locations/${locationToSlug(resource.location)}`}>
          {resource.location}
        </Link>
      </p>
      <p className="lede">{resource.description}</p>

      <section aria-labelledby="contact-heading" className="detail-block">
        <h2 id="contact-heading">Contact</h2>
        <dl className="detail-list">
          <dt>Address</dt>
          <dd>{resource.address}</dd>
          {resource.phone && (
            <>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${resource.phone.replace(/\s+/g, "")}`}>
                  {resource.phone}
                </a>
              </dd>
            </>
          )}
          {resource.email && (
            <>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${resource.email}`}>{resource.email}</a>
              </dd>
            </>
          )}
          {resource.website && (
            <>
              <dt>Website</dt>
              <dd>
                <a
                  href={resource.website}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {resource.website.replace(/^https?:\/\//, "")}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </>
          )}
        </dl>
      </section>

      {resource.openingHours && (
        <section aria-labelledby="opening-heading" className="detail-block">
          <h2 id="opening-heading">Opening hours</h2>
          <dl className="detail-list">
            {resource.openingHours.map((entry) => (
              <Fragment key={entry.days}>
                <dt>{entry.days}</dt>
                <dd>{entry.hours}</dd>
              </Fragment>
            ))}
          </dl>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="related-block">
          <h2 id="related-heading">Related resources</h2>
          <p className="related-note">
            Other resources in {resource.category} or {resource.location}.
          </p>
          <ul className="card-grid">
            {related.map((item) => (
              <ResourceCard key={item.slug} resource={item} />
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
