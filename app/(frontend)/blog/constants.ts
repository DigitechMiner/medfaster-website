export interface BlogPost {
  id: number;
  // URL segment for the article page under /blog
  slug: string;
  title: string;
  author: string;
  // Optional author details (Blog Posts → About the author)
  authorTitle?: string;
  authorBio?: string;
  authorProfileUrl?: string;
  date: string;
  // ISO date, for structured data
  publishedDate?: string;
  excerpt: string;
  image: string;
  // Cover image description from the media library
  imageAlt?: string;
  // Shorter title for search results (Blog Posts → SEO title)
  seoTitle?: string;
  // ISO date of the last edit, for structured data
  updatedAt?: string;
  tags: string[];
  featured?: boolean;
  // Estimated reading time in minutes
  minutes?: number;
}

// Articles are written in the admin panel (Content → Blog Posts); the blog shows a
// "coming soon" state while none are published.
export const BLOG_POSTS: BlogPost[] = [];

