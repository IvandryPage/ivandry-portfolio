import type { ProjectCategory } from "@/types/project.types";

const indonesianLabels: Record<ProjectCategory, string> = {
  "Game Development": "Game",
  "Mobile Development": "Aplikasi Mobile",
  "Software Development": "Software",
  "Web Development": "Web",
};

export function projectCategoryLabel(category: ProjectCategory, locale: string) {
  return locale === "id" ? indonesianLabels[category] : category;
}
