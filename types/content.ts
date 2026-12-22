export type BlogPost = {
  slug: string;
  legacyId: number;
  date: string;
  title: string;
  topic: "Architecture" | "Security" | "Performance" | "Industry" | "Career";
  description: string;
  tags: readonly string[];
  image?: string;
  readingTime?: string;
};

export type Experience = {
  date: string;
  title: string;
  site: string;
  role?: string;
  /** Technologies and practices named in the highlights. */
  context: readonly string[];
  highlights: readonly string[];
};

export type Project = {
  name: string;
  description: string;
  technologies: readonly string[];
  repository: string;
  status?: "Active" | "Archived";
  /** Ordered stages of the system, drawn as a one-line schematic. */
  flow?: readonly string[];
};
