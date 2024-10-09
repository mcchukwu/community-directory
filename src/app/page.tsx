import { ResourceBrowser } from "@/components/ResourceBrowser";
import { getResources } from "@/data/resources";

export default function Home() {
  const resources = getResources();

  return (
    <main>
      <h1>Community Directory</h1>
      <p>
        {resources.length} community resources, all fictional sample data.
      </p>

      <ResourceBrowser resources={resources} />
    </main>
  );
}
