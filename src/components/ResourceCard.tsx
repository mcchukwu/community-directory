import Link from "next/link";
import type { Resource } from "@/data/resources";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <li className="card">
      <p className="card-category">{resource.category}</p>
      <h2 className="card-title">
        <Link href={`/resources/${resource.slug}`}>{resource.name}</Link>
      </h2>
      <p className="card-location">{resource.location}</p>
      <p className="card-description">{resource.description}</p>
    </li>
  );
}
