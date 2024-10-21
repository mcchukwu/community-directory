import Link from "next/link";
import { categoryToSlug, type Resource } from "@/data/resources";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <li className="card">
      <Link
        className="card-category"
        href={`/categories/${categoryToSlug(resource.category)}`}
      >
        {resource.category}
      </Link>
      <h2 className="card-title">
        <Link href={`/resources/${resource.slug}`}>{resource.name}</Link>
      </h2>
      <p className="card-location">{resource.location}</p>
      <p className="card-description">{resource.description}</p>
    </li>
  );
}
