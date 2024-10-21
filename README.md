# Community Directory

A small directory for discovering community resources. Built with Next.js (App Router), React and TypeScript.

All resources in this project are fictional sample data. They are not real organisations and the contact details do not work.

## Requirements

- Node.js 20.17.0 (see `.nvmrc`)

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

- `/` — the full directory
- `/resources/[slug]` — one resource

## Browsing

The directory can be searched by name and description, filtered by category and location, and sorted A–Z or Z–A. Results are paged six at a time. Filters are held in the browser for now; they are not part of the URL, so a refresh resets them.

## Data

Resources live in `src/data/resources.ts`. Each record has a name, description, category, location, address, phone number and email address. Twelve records cover six categories and four locations.

There is no database, no authentication and no admin interface. To change the directory, edit the data module.

## Structure

```text
src/app       routes, layout, loading state and styles
src/components  resource card and the browser with filters
src/data      resource records and types
```
