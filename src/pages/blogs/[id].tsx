"use client";

import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Blog } from '@/lib/types';
import { format, isValid } from 'date-fns';
import { CalendarDays, Clock, User, Heart, Share2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { fetchBlog } from '@/lib/blog-api';

async function fetchBlogById(id: string): Promise<Blog | undefined> {
  return fetchBlog(id);
}

function BlogDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <Skeleton className="h-12 w-full mb-6" />
        <div className="flex items-center gap-6 mb-8">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-6 w-24" />
            <div className="flex items-center gap-2">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-6 w-28" />
            </div>
        </div>
        <Skeleton className="h-[450px] w-full rounded-lg mb-8" />
        <div className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-5/6" />
            <Skeleton className="h-6 w-full mt-4" />
            <Skeleton className="h-6 w-3/4" />
        </div>
    </div>
  );
}


export default function BlogDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { toast } = useToast();

  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    setLikeCount(Math.floor(Math.random() * 500) + 20);
  }, []);

  const { data: blog, isLoading, error } = useQuery<Blog>({
    queryKey: ['blog', id],
    queryFn: () => fetchBlogById(id!),
    enabled: !!id,
  });

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleShare = () => {
    if (navigator.share && blog) {
      navigator.share({
        title: blog.title,
        text: blog.description,
        url: window.location.href,
      })
      .catch((error) => console.log('Error sharing', error));
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied!",
        description: "The blog post link has been copied to your clipboard.",
      });
    }
  };

  if (isLoading) {
    return <BlogDetailSkeleton />;
  }

  if (error) {
    return <div className="container mx-auto p-8 text-center text-destructive bg-destructive/10 rounded-lg">Error: Failed to load post.</div>;
  }

  if (!blog) {
    return <div className="container mx-auto p-8 text-center">Blog post not found.</div>;
  }

  return (
    <article className="container mx-auto px-4 py-8 md:py-16 max-w-4xl">
       <div className="mb-8">
          <p className="text-primary font-semibold uppercase tracking-wider">{blog.category.join(', ')}</p>
          <h1 className="font-bold text-3xl md:text-5xl mt-2 text-foreground">
              {blog.title}
          </h1>
       </div>
      
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-8">
          <div className='flex items-center gap-2'>
              <CalendarDays className="w-4 h-4"/>
              <span>{blog.createdAt && isValid(new Date(blog.createdAt)) ? format(new Date(blog.createdAt), 'MMMM dd, yyyy') : 'Unknown date'}</span>
          </div>
          <div className='flex items-center gap-2'>
              <Clock className="w-4 h-4"/>
              <span>{blog.readTime} min read</span>
          </div>
           <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                  <AvatarImage src={blog.author.avatar} alt={blog.author.name} />
                  <AvatarFallback>{blog.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-medium text-foreground">{blog.author.name}</span>
          </div>
      </div>

       <div className="relative w-full h-64 md:h-[450px] rounded-lg overflow-hidden mb-8">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="object-cover w-full h-full"
          data-ai-hint="technology abstract"
        />
      </div>

      <div className="prose prose-lg max-w-none text-foreground prose-p:leading-relaxed prose-headings:font-bold prose-headings:text-foreground prose-a:text-primary">
        <p>{blog.content}</p>

        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        
        <h3>A subheading for more detail</h3>
        
        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
      </div>

      <div className="mt-12 py-6 border-t border-b">
        <div className="flex items-center justify-center gap-6">
          <Button variant="ghost" onClick={handleLike} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
            <Heart className={cn("w-6 h-6 transition-all", isLiked ? "text-primary fill-current" : "")} />
            <span className="font-semibold text-lg text-current">{likeCount > 0 ? likeCount : ''}</span>
          </Button>
          <Button variant="ghost" onClick={handleShare} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
            <Share2 className="w-6 h-6" />
            <span className="font-semibold text-lg text-current">Share</span>
          </Button>
        </div>
      </div>

        <div className="mt-12 flex flex-wrap gap-2">
            {blog.category.map((cat) => (
                <Badge key={cat} variant="secondary">{cat}</Badge>
            ))}
        </div>
    </article>
  );
}
