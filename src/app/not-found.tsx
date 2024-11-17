import Link from "next/link";
import {
  categories,
  categoryToSlug,
  locationToSlug,
  locations,
} from "@/data/resources";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <h1>Page not found</h1>
      <p>
        We could not find that page. Check the address, or start again from the
        full directory.
      </p>
      <p>
        <Link className="primary-link" href="/">
          Back to the directory
        </Link>
      </p>

      <section aria-labelledby="browse-heading" className="detail-block">
        <h2 id="browse-heading">Browse the directory</h2>
        <div className="not-found-grid">
          <div>
            <h3>Categories</h3>
            <ul>
              {categories.map((category) => (
                <li key={category}>
                  <Link href={`/categories/${categoryToSlug(category)}`}>
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Locations</h3>
            <ul>
              {locations.map((location) => (
                <li key={location}>
                  <Link href={`/locations/${locationToSlug(location)}`}>
                    {location}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
