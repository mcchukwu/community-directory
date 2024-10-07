import { getResources } from "@/data/resources";
import Link from "next/link";

export default function Home() {
  const resources = getResources();

  return (
    <main>
      <h1>Community Directory</h1>
      <p>
        {resources.length} community resources, all fictional sample data.
      </p>

      <ul className="resource-list">
        {resources.map((resource) => (
          <li key={resource.slug} className="resource-row">
            <h2>
              <Link href={`/resources/${resource.slug}`}>
                {resource.name}
              </Link>
            </h2>
            <p className="resource-meta">
              {resource.category} · {resource.location}
            </p>
            <p>{resource.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
