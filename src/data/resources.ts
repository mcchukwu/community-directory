export type Category =
  | "Food"
  | "Education"
  | "Health"
  | "Arts"
  | "Sports"
  | "Support";

export type Location =
  | "Alder Park"
  | "Millbrook"
  | "Southgate"
  | "Harbour View";

export interface OpeningHours {
  days: string;
  hours: string;
}

export interface Resource {
  slug: string;
  name: string;
  description: string;
  category: Category;
  location: Location;
  address: string;
  phone?: string;
  email?: string;
  website?: string;
  openingHours?: OpeningHours[];
}

export type SortOrder = "name-asc" | "name-desc" | "category-asc";

export const DEFAULT_SORT: SortOrder = "name-asc";

export const sortOrders: { value: SortOrder; label: string }[] = [
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "category-asc", label: "Category A–Z" },
];

export function isSortOrder(value: string): value is SortOrder {
  return sortOrders.some((option) => option.value === value);
}

export interface ResourceFilters {
  query?: string;
  category?: Category | "All";
  location?: Location | "All";
}

export interface ResourcePage {
  items: Resource[];
  page: number;
  totalPages: number;
  total: number;
}

export const PAGE_SIZE = 6;

export const categories: Category[] = [
  "Food",
  "Education",
  "Health",
  "Arts",
  "Sports",
  "Support",
];

export const locations: Location[] = [
  "Alder Park",
  "Millbrook",
  "Southgate",
  "Harbour View",
];

export const resources: Resource[] = [
  {
    slug: "alder-park-food-bank",
    name: "Alder Park Food Bank",
    description:
      "A weekly food bank for households in Alder Park, with a small pantry of dry goods and fresh produce when available.",
    category: "Food",
    location: "Alder Park",
    address: "14 Mercer Street, Alder Park",
    phone: "555-0142",
    email: "hello@alderparkfoodbank.example",
    website: "https://alderparkfoodbank.example",
    openingHours: [
      { days: "Tuesday", hours: "10:00am – 2:00pm" },
      { days: "Thursday", hours: "4:00pm – 7:00pm" },
    ],
  },
  {
    slug: "millbrook-community-kitchen",
    name: "Millbrook Community Kitchen",
    description:
      "A volunteer kitchen serving hot lunches and running a basic cooking class for anyone in the neighbourhood.",
    category: "Food",
    location: "Millbrook",
    address: "2 Weaver Lane, Millbrook",
    phone: "555-0177",
    email: "kitchen@millbrookcommunity.example",
    website: "https://millbrookcommunity.example",
    openingHours: [{ days: "Monday to Friday", hours: "12:00pm – 2:00pm" }],
  },
  {
    slug: "southgate-tutoring-hub",
    name: "Southgate Tutoring Hub",
    description:
      "Free after-school tutoring for secondary students, with volunteers covering maths, science and English.",
    category: "Education",
    location: "Southgate",
    address: "88 Rowan Road, Southgate",
    phone: "555-0119",
    email: "learn@southgatetutoring.example",
    website: "https://southgatetutoring.example",
    openingHours: [{ days: "Monday to Thursday", hours: "4:00pm – 6:30pm" }],
  },
  {
    slug: "alder-park-toy-library",
    name: "Alder Park Toy Library",
    description:
      "A toy lending library for families with young children, with puzzles, board games and outdoor toys to borrow.",
    category: "Education",
    location: "Alder Park",
    address: "3 Chapel Yard, Alder Park",
    phone: "555-0164",
    email: "toys@alderparktoylibrary.example",
    openingHours: [
      { days: "Wednesday", hours: "9:30am – 12:00pm" },
      { days: "Saturday", hours: "10:00am – 1:00pm" },
    ],
  },
  {
    slug: "harbour-view-clinic",
    name: "Harbour View Clinic",
    description:
      "A walk-in clinic offering general consultations and a weekly drop-in session for older residents.",
    category: "Health",
    location: "Harbour View",
    address: "41 Quay Street, Harbour View",
    phone: "555-0188",
    email: "reception@harbourviewclinic.example",
    website: "https://harbourviewclinic.example",
    openingHours: [
      { days: "Monday to Friday", hours: "8:30am – 5:00pm" },
      { days: "Saturday", hours: "9:00am – 12:00pm" },
    ],
  },
  {
    slug: "millbrook-mental-health-line",
    name: "Millbrook Mental Health Line",
    description:
      "A telephone support line staffed by trained volunteers, with a call-back service for people who prefer not to wait.",
    category: "Health",
    location: "Millbrook",
    address: "31 Grove Terrace, Millbrook",
    phone: "555-0190",
    email: "support@millbrookmentalhealth.example",
    openingHours: [{ days: "Every day", hours: "6:00pm – 10:00pm" }],
  },
  {
    slug: "southgate-arts-collective",
    name: "Southgate Arts Collective",
    description:
      "A shared studio and exhibition space for local artists, with open evenings and a monthly print workshop.",
    category: "Arts",
    location: "Southgate",
    address: "7 Foundry Row, Southgate",
    phone: "555-0133",
    email: "studio@southgatearts.example",
    website: "https://southgatearts.example",
    openingHours: [{ days: "Tuesday to Sunday", hours: "10:00am – 6:00pm" }],
  },
  {
    slug: "harbour-view-choir",
    name: "Harbour View Choir",
    description:
      "A community choir that rehearses weekly and performs at the harbour festival. No audition and no experience needed.",
    category: "Arts",
    location: "Harbour View",
    address: "12 Sailmaker Court, Harbour View",
    phone: "555-0155",
    email: "sing@harbourviewchoir.example",
    openingHours: [{ days: "Thursday", hours: "7:30pm – 9:30pm" }],
  },
  {
    slug: "alder-park-running-club",
    name: "Alder Park Running Club",
    description:
      "A friendly running club with a Saturday social run, a beginners group and a shared lift to local races.",
    category: "Sports",
    location: "Alder Park",
    address: "Alder Park Pavilion, Alder Park",
    phone: "555-0121",
    email: "run@alderparkrunners.example",
    website: "https://alderparkrunners.example",
    openingHours: [{ days: "Saturday", hours: "8:30am – 10:00am" }],
  },
  {
    slug: "millbrook-youth-football",
    name: "Millbrook Youth Football",
    description:
      "Weekend football for ages 8 to 16, with loaned kit and a free taster session at the start of each season.",
    category: "Sports",
    location: "Millbrook",
    address: "Millbrook Recreation Ground, Millbrook",
    phone: "555-0146",
    website: "https://millbrookyouthfc.example",
  },
  {
    slug: "southgate-advice-service",
    name: "Southgate Advice Service",
    description:
      "Free advice on housing, benefits and employment, with drop-in hours and telephone appointments.",
    category: "Support",
    location: "Southgate",
    address: "22 Market Arcade, Southgate",
    phone: "555-0102",
    email: "advice@southgateadvice.example",
    openingHours: [
      { days: "Monday, Wednesday and Friday", hours: "9:00am – 1:00pm" },
    ],
  },
  {
    slug: "harbour-view-family-support",
    name: "Harbour View Family Support",
    description:
      "Practical support for families with young children, including a weekly play group and help with forms.",
    category: "Support",
    location: "Harbour View",
    address: "5 Netley Close, Harbour View",
    email: "families@harbourviewfamily.example",
  },
];

export function getResources(): Resource[] {
  return [...resources].sort((a, b) => a.name.localeCompare(b.name));
}

export function filterResources(
  list: Resource[],
  filters: ResourceFilters = {}
): Resource[] {
  const term = (filters.query ?? "").trim().toLowerCase();
  const category = filters.category ?? "All";
  const location = filters.location ?? "All";

  return list.filter((resource) => {
    const matchesCategory =
      category === "All" || resource.category === category;
    const matchesLocation =
      location === "All" || resource.location === location;
    const matchesQuery =
      term === "" ||
      resource.name.toLowerCase().includes(term) ||
      resource.description.toLowerCase().includes(term);

    return matchesCategory && matchesLocation && matchesQuery;
  });
}

export function sortResources(
  list: Resource[],
  sort: SortOrder = DEFAULT_SORT
): Resource[] {
  const sorted = [...list];

  if (sort === "category-asc") {
    return sorted.sort(
      (a, b) =>
        a.category.localeCompare(b.category) ||
        a.name.localeCompare(b.name)
    );
  }

  const direction = sort === "name-desc" ? -1 : 1;

  return sorted.sort((a, b) => a.name.localeCompare(b.name) * direction);
}

export function paginateResources(
  list: Resource[],
  page: number,
  pageSize: number = PAGE_SIZE
): ResourcePage {
  const size = Math.max(1, Math.trunc(pageSize) || PAGE_SIZE);
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const currentPage = Math.min(Math.max(Math.trunc(page) || 1, 1), totalPages);
  const start = (currentPage - 1) * size;

  return {
    items: list.slice(start, start + size),
    page: currentPage,
    totalPages,
    total,
  };
}

export function getResource(slug: string): Resource | undefined {
  return resources.find((resource) => resource.slug === slug);
}

export function categoryToSlug(category: Category): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

export function categoryFromSlug(slug: string): Category | undefined {
  return categories.find((category) => categoryToSlug(category) === slug);
}

export function getResourcesByCategory(category: Category): Resource[] {
  return getResources().filter((resource) => resource.category === category);
}

export function locationToSlug(location: Location): string {
  return location.toLowerCase().replace(/\s+/g, "-");
}

export function locationFromSlug(slug: string): Location | undefined {
  return locations.find((location) => locationToSlug(location) === slug);
}

export function getResourcesByLocation(location: Location): Resource[] {
  return getResources().filter((resource) => resource.location === location);
}

export function getRelatedResources(resource: Resource, limit = 3): Resource[] {
  return getResources()
    .filter(
      (item) =>
        item.slug !== resource.slug &&
        (item.category === resource.category ||
          item.location === resource.location)
    )
    .sort((a, b) => {
      const aRank = a.category === resource.category ? 0 : 1;
      const bRank = b.category === resource.category ? 0 : 1;

      return aRank - bRank || a.name.localeCompare(b.name);
    })
    .slice(0, limit);
}
