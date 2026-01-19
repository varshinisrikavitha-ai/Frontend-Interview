export interface Author {
  name: string;
  title: string;
  avatar: string;
}

export interface Blog {
  id: string;
  title: string;
  category: string[];
  description: string;
  content: string;
  coverImage: string;
  createdAt: string;
  featured?: boolean;
  readTime: number; // in minutes
  author: Author;
  icon?: string;
}
