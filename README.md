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

## Data

Resources live in `src/data/resources.ts`. Each record has a name, description, category, location, address and contact details. There is no database and no authentication.

## Structure

```text
src/app       routes, layout and styles
src/data      resource records and types
```
