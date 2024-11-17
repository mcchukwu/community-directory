import type { Metadata } from "next";
import { ResourceBrowser } from "@/components/ResourceBrowser";
import { getResources } from "@/data/resources";

export const metadata: Metadata = {
  description:
    "Browse fictional community resources by category and location, with contact details and opening information.",
};

export default function Home() {
  const resources = getResources();

  return (
    <main id="main-content" tabIndex={-1}>
      <h1>Community Directory</h1>
      <p>
        {resources.length} community resources, all fictional sample data.
      </p>

      <ResourceBrowser resources={resources} />
    </main>
  );
}
