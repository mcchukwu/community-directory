import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categoryToSlug, getResource, resources } from "@/data/resources";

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

  return {
    title: resource.name,
    description: resource.description,
  };
}

export default function ResourcePage({ params }: ResourcePageProps) {
  const resource = getResource(params.slug);

  if (!resource) {
    notFound();
  }

  return (
    <main>
      <p className="back-link">
        <Link href="/">Back to the directory</Link>
      </p>

      <h1>{resource.name}</h1>
      <p className="resource-meta">
        <Link href={`/categories/${categoryToSlug(resource.category)}`}>
          {resource.category}
        </Link>{" "}
        · {resource.location}
      </p>
      <p className="lede">{resource.description}</p>

      <section aria-labelledby="contact-heading" className="detail-block">
        <h2 id="contact-heading">Contact</h2>
        <dl className="detail-list">
          <dt>Address</dt>
          <dd>{resource.address}</dd>
          <dt>Phone</dt>
          <dd>{resource.phone}</dd>
          <dt>Email</dt>
          <dd>{resource.email}</dd>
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
    </main>
  );
}
