"use client";

import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import BlogCard from '@/components/blog/BlogCard';
import BlogListSkeleton from '@/components/blog/BlogListSkeleton';
import type { Blog } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Link } from 'react-router-dom';
import { fetchBlogs } from '@/lib/blog-api';

export default function Home() {
  const { data: blogs, isLoading, error } = useQuery<Blog[]>({
    queryKey: ['blogs'],
    queryFn: fetchBlogs,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  const { featuredBlogs, latestBlogs } = useMemo(() => {
    const featured = blogs?.filter((b) => b.featured) || [];
    const latest = blogs?.filter((b) => !b.featured) || [];
    return { featuredBlogs: featured, latestBlogs: latest };
  }, [blogs]);

  const paginatedBlogs = useMemo(() => {
    const startIndex = (currentPage - 1) * blogsPerPage;
    return latestBlogs.slice(startIndex, startIndex + blogsPerPage);
  }, [latestBlogs, currentPage, blogsPerPage]);

  const totalPages = Math.ceil(latestBlogs.length / blogsPerPage);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <>
      <div className="bg-accent">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="text-center md:text-left max-w-4xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">Blog</p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Our ideas and insights on suppliers, vendors, networks, platform, and much more.
            </h1>
          </div>

          {isLoading ? (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <BlogListSkeleton count={2} />
            </div>
          ) : error ? null : (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} variant="featured" />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold">Latest Blogs</h2>
          <Link to="/blogs/new">
            <Button>
              <Plus className="-ml-1 mr-2 h-5 w-5" />
              Create Post
            </Button>
          </Link>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BlogListSkeleton count={6} />
          </div>
        ) : error ? (
          <div className="p-4 text-center text-destructive bg-destructive/10 rounded-md">
            Error fetching posts. Please try again later.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {paginatedBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} variant="default" />
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-16">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft />
                </Button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                    key={i}
                    variant={currentPage === i + 1 ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => handlePageChange(i + 1)}
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight />
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      <div className="bg-accent">
        <div className="container mx-auto px-4 py-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                        Help your portfolio companies with strategy. Leave the vendor management to us.
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Drill down into your portfolio's vendor spend and market data. You'll get a clear picture of where your money is going, and where you can save.
                    </p>
                    <Button size="lg" className="mt-8">Book a meeting today</Button>
                </div>
                 <div className="relative h-64 md:h-full w-full min-h-[300px]">
                    <img
                        src={PlaceHolderImages.find(p => p.id === 'cta-image-1')?.imageUrl || ''}
                        alt="Vendor management strategy"
                        className="object-cover rounded-lg w-full h-full"
                        data-ai-hint="business meeting"
                    />
                 </div>
            </div>
        </div>
      </div>
    </>
  );
}
