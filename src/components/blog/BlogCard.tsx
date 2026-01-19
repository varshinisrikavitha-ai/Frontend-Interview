'use client';

import type { Blog } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, isValid } from 'date-fns';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface BlogCardProps {
  blog: Blog;
  variant?: 'default' | 'featured';
}

export default function BlogCard({ blog, variant = 'default' }: BlogCardProps) {
  if (variant === 'featured') {
    return (
      <Link to={`/blogs/${blog.id}`} className="group block bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-64 w-full">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="object-cover w-full h-full"
            data-ai-hint="abstract technology"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h2 className="text-2xl font-bold text-white leading-tight">{blog.title}</h2>
          </div>
        </div>
        <div className="p-6">
          <p className="text-muted-foreground mb-4 line-clamp-2">{blog.description}</p>
          <div className="flex items-center text-primary font-semibold">
            Read More
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/blogs/${blog.id}`} className="group flex flex-col">
      <div className="relative aspect-[16/10] w-full bg-muted rounded-lg overflow-hidden">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          data-ai-hint="business tech"
        />
      </div>
      <div className="mt-4">
        <p className="text-sm text-primary font-semibold uppercase tracking-wider">
          {blog.createdAt && isValid(new Date(blog.createdAt))
            ? format(new Date(blog.createdAt), 'MMM dd, yyyy')
            : 'Unknown date'}
        </p>
        <h3 className="text-xl font-bold text-foreground mt-1 group-hover:text-primary transition-colors">
          {blog.title}
        </h3>
        <p className="text-muted-foreground mt-2 line-clamp-2">{blog.description}</p>
      </div>
    </Link>
  );
}
