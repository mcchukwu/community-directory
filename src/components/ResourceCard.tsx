import Link from "next/link";
import {
  categoryToSlug,
  locationToSlug,
  type Resource,
} from "@/data/resources";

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
      <p className="card-location">
        <Link href={`/locations/${locationToSlug(resource.location)}`}>
          {resource.location}
        </Link>
      </p>
      <p className="card-description">{resource.description}</p>
    </li>
  );
}
