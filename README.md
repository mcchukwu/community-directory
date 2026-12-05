# Community Directory

A directory for browsing community resources across Lagos: food banks, tutoring, clinics, arts groups, sports clubs and support services. Built with Next.js (App Router), React and TypeScript.

The four location names — Yaba, Ikeja, Surulere and Lekki — are real Lagos areas. Every organisation is invented, and the street addresses, phone numbers, emails and websites are illustrative sample data. The `.example` domains do not resolve and the phone numbers are not real. Nothing here describes a verified organisation.

## Requirements

- Node.js 20.17.0 (see `.nvmrc`)
- npm

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — ESLint

## Routes

- `/` — the directory, with search, filters, sorting and pagination
- `/resources/[slug]` — one resource: contact details, opening hours and related resources
- `/categories/[slug]` — resources in one category
- `/locations/[slug]` — resources in one location
- `/sitemap.xml` — every public page
- `/robots.txt` — crawler rules and the sitemap location

Unknown resources, categories, locations and top-level paths render the custom not found page.

## Browsing

The home page keeps its state in the URL, so a filtered view can be refreshed, bookmarked, shared and reached with the back button.

| Parameter | Values | Default |
| --- | --- | --- |
| `q` | Free text, matched against name and description | empty |
| `category` | `food`, `education`, `health`, `arts`, `sports`, `support` | all |
| `location` | `yaba`, `ikeja`, `surulere`, `lekki` | all |
| `sort` | `name-asc`, `name-desc`, `category-asc` | `name-asc` |
| `page` | Page number, six resources per page | `1` |

Example: `/?q=clinic&location=lekki&sort=name-desc`.

Category chips show how many resources match the current search and location. Clear filters removes every parameter. An unknown or out-of-range value falls back to the default, and an out-of-range page is clamped to the last page.

## Data

Resources live in `src/data/resources.ts`. The `Resource` interface has a slug, name, description, category, location and address, plus optional phone, email, website and opening hours. The module exports the `Category` and `Location` unions, the sample records, and the helpers for filtering, sorting, pagination, slugs and related resources. The home route, the category and location routes and the detail route all read from it.

There is no database, authentication, admin interface, map or geocoding. To change the directory, edit the data module and rebuild.

## Configuration

`NEXT_PUBLIC_SITE_URL` sets the absolute site URL used by the sitemap, robots rules and canonical and Open Graph metadata. It defaults to `http://localhost:3000` when unset, which is enough for local development.

## Project structure

```text
src/app                  routes, layout, loading, not found and error states, sitemap, robots
src/components           filter bar, resource card, breadcrumbs
src/data                 resource records, types and query helpers
src/lib                  URL query parsing and the site URL
```

## Known limitations

- The data is a fixed list in the repository. Editing a resource means editing the module and rebuilding the site.
- Search is a case-insensitive substring match over name and description, not a ranked or fuzzy search.
- The dependency versions are pinned for reproducibility. `npm audit` reports advisories in Next.js 14.2.11 and its PostCSS dependency that are only resolved in later major versions.
