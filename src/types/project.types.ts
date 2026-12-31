export interface Project {
  id: string
  title: string
  subtitle: string
  concept: string
  stack: string[]
  categories?: ProjectCategory[]
  status?: string
  details?: ProjectDetails
  imageUrl?: string
  liveUrl?: string
  githubUrl?: string
}

export type ProjectCategory =
  | "Game Development"
  | "Mobile Development"
  | "Software Development"
  | "Web Development"

export interface ProjectDetails {
  context?: string
  contribution?: string
  features?: string[]
  implementation?: string[]
  challenges?: string[]
}