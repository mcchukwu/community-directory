import type { MetadataRoute } from "next";
import {
  categories,
  categoryToSlug,
  locations,
  locationToSlug,
  resources,
} from "@/data/resources";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    ...categories.map((category) => `/categories/${categoryToSlug(category)}`),
    ...locations.map((location) => `/locations/${locationToSlug(location)}`),
    ...resources.map((resource) => `/resources/${resource.slug}`),
  ];

  return routes.map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
