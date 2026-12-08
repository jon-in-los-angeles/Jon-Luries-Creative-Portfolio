// Shapes of the content the API serves. The content itself lives in server/storage.ts.

export type Project = {
  id: number;
  title: string;
  category: string;
  client: string;
  role: string;
  description: string;
  imageUrl: string;
  challenges: string[];
  results: string[];
  featured: boolean | null;
  year: number;
  tags: string[];
};

export type Experience = {
  id: number;
  title: string;
  company: string;
  location: string;
  startYear: number;
  endYear: number | null;
  description: string;
  highlights: string[] | null;
  icon: string;
  color: string;
};

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  projectType: string;
  message: string;
  createdAt: string;
};

export type InsertContactMessage = Omit<ContactMessage, "id" | "createdAt">;

export type Video = {
  id: number;
  title: string;
  description: string;
  vimeoUrl: string;
  thumbnailUrl: string;
  duration: string;
  year: number;
  category: string;
  featured: boolean | null;
};
