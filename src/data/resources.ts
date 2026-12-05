export type Category =
  | "Food"
  | "Education"
  | "Health"
  | "Arts"
  | "Sports"
  | "Support";

export type Location = "Yaba" | "Ikeja" | "Surulere" | "Lekki";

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
  "Yaba",
  "Ikeja",
  "Surulere",
  "Lekki",
];

export const resources: Resource[] = [
  {
    slug: "yaba-food-bank",
    name: "Yaba Food Bank",
    description:
      "A weekly food bank for households in Yaba, with a small pantry of dry goods and fresh produce when available.",
    category: "Food",
    location: "Yaba",
    address: "14 Herbert Macaulay Way, Yaba",
    phone: "0803 555 0142",
    email: "hello@yabafoodbank.example",
    website: "https://yabafoodbank.example",
    openingHours: [
      { days: "Tuesday", hours: "10:00am – 2:00pm" },
      { days: "Thursday", hours: "4:00pm – 7:00pm" },
    ],
  },
  {
    slug: "ikeja-community-kitchen",
    name: "Ikeja Community Kitchen",
    description:
      "A volunteer kitchen serving hot lunches and running a basic cooking class for anyone in the neighbourhood.",
    category: "Food",
    location: "Ikeja",
    address: "2 Allen Avenue, Ikeja",
    phone: "0805 555 0177",
    email: "kitchen@ikejacommunity.example",
    website: "https://ikejacommunity.example",
    openingHours: [{ days: "Monday to Friday", hours: "12:00pm – 2:00pm" }],
  },
  {
    slug: "surulere-tutoring-hub",
    name: "Surulere Tutoring Hub",
    description:
      "Free after-school tutoring for secondary students, with volunteers covering maths, science and English.",
    category: "Education",
    location: "Surulere",
    address: "88 Bode Thomas Street, Surulere",
    phone: "0806 555 0119",
    email: "learn@suruleretutoring.example",
    website: "https://suruleretutoring.example",
    openingHours: [{ days: "Monday to Thursday", hours: "4:00pm – 6:30pm" }],
  },
  {
    slug: "yaba-toy-library",
    name: "Yaba Toy Library",
    description:
      "A toy lending library for families with young children, with puzzles, board games and outdoor toys to borrow.",
    category: "Education",
    location: "Yaba",
    address: "3 Alagomeji Street, Yaba",
    phone: "0807 555 0164",
    email: "toys@yabatoylibrary.example",
    openingHours: [
      { days: "Wednesday", hours: "9:30am – 12:00pm" },
      { days: "Saturday", hours: "10:00am – 1:00pm" },
    ],
  },
  {
    slug: "lekki-community-clinic",
    name: "Lekki Community Clinic",
    description:
      "A walk-in clinic offering general consultations and a weekly drop-in session for older residents.",
    category: "Health",
    location: "Lekki",
    address: "41 Admiralty Way, Lekki",
    phone: "0808 555 0188",
    email: "reception@lekkiclinic.example",
    website: "https://lekkiclinic.example",
    openingHours: [
      { days: "Monday to Friday", hours: "8:30am – 5:00pm" },
      { days: "Saturday", hours: "9:00am – 12:00pm" },
    ],
  },
  {
    slug: "yaba-mental-health-line",
    name: "Yaba Mental Health Line",
    description:
      "A telephone support line staffed by trained volunteers, with a call-back service for people who prefer not to wait.",
    category: "Health",
    location: "Yaba",
    address: "31 Iwaya Road, Yaba",
    phone: "0809 555 0190",
    email: "support@yabamentalhealth.example",
    openingHours: [{ days: "Every day", hours: "6:00pm – 10:00pm" }],
  },
  {
    slug: "surulere-arts-collective",
    name: "Surulere Arts Collective",
    description:
      "A shared studio and exhibition space for local artists, with open evenings and a monthly print workshop.",
    category: "Arts",
    location: "Surulere",
    address: "7 Ogunlana Drive, Surulere",
    phone: "0810 555 0133",
    email: "studio@surulerearts.example",
    website: "https://surulerearts.example",
    openingHours: [{ days: "Tuesday to Sunday", hours: "10:00am – 6:00pm" }],
  },
  {
    slug: "lekki-community-choir",
    name: "Lekki Community Choir",
    description:
      "A community choir that rehearses weekly and performs at local festivals. No audition and no experience needed.",
    category: "Arts",
    location: "Lekki",
    address: "12 Fola Osibo Street, Lekki",
    phone: "0811 555 0155",
    email: "sing@lekkichoir.example",
    openingHours: [{ days: "Thursday", hours: "7:30pm – 9:30pm" }],
  },
  {
    slug: "yaba-running-club",
    name: "Yaba Running Club",
    description:
      "A friendly running club with a Saturday social run, a beginners group and a shared lift to local races.",
    category: "Sports",
    location: "Yaba",
    address: "4 Abule Ijesha Road, Yaba",
    phone: "0812 555 0121",
    email: "run@yabarunners.example",
    website: "https://yabarunners.example",
    openingHours: [{ days: "Saturday", hours: "8:30am – 10:00am" }],
  },
  {
    slug: "ikeja-youth-football",
    name: "Ikeja Youth Football",
    description:
      "Weekend football for ages 8 to 16, with loaned kit and a free taster session at the start of each season.",
    category: "Sports",
    location: "Ikeja",
    address: "Ikeja Recreation Ground, Ikeja",
    phone: "0813 555 0146",
    website: "https://ikejayouthfc.example",
  },
  {
    slug: "surulere-advice-service",
    name: "Surulere Advice Service",
    description:
      "Free advice on housing, benefits and employment, with drop-in hours and telephone appointments.",
    category: "Support",
    location: "Surulere",
    address: "22 Adeniran Ogunsanya Street, Surulere",
    phone: "0814 555 0102",
    email: "advice@surulereadvice.example",
    openingHours: [
      { days: "Monday, Wednesday and Friday", hours: "9:00am – 1:00pm" },
    ],
  },
  {
    slug: "lekki-family-support",
    name: "Lekki Family Support",
    description:
      "Practical support for families with young children, including a weekly play group and help with forms.",
    category: "Support",
    location: "Lekki",
    address: "5 Ikate Close, Lekki",
    email: "families@lekkifamilysupport.example",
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
