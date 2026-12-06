export const projectCategories = [
  "Insurance Platform",
  "Applied AI",
  "Marketplace",
  "Admin Platform",
  "Conversational AI",
] as const;

export const projectStatuses = ["Live in production", "Open source", "Live", "Delivered"] as const;

export const blogCategories = ["AI Engineering", "Frontend", "Backend", "Career"] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectStatus = (typeof projectStatuses)[number];
export type BlogCategory = (typeof blogCategories)[number];
