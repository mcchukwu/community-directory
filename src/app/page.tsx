import { ResourceCard } from "@/components/ResourceCard";
import { getResources } from "@/data/resources";

export default function Home() {
  const resources = getResources();

  return (
    <main>
      <h1>Community Directory</h1>
      <p>
        {resources.length} community resources, all fictional sample data.
      </p>

      <ul className="card-grid">
        {resources.map((resource) => (
          <ResourceCard key={resource.slug} resource={resource} />
        ))}
      </ul>
    </main>
  );
}
