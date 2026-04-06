'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Clock, ArrowRight, Tag } from 'lucide-react';
import { Post, slugify } from '@/data/content';
import { cn } from '@/lib/utils';

interface ArticleCardProps {
  post: Post;
  variant?: 'default' | 'featured' | 'compact';
}

export default function ArticleCard({ post, variant = 'default' }: ArticleCardProps) {
  const isFeatured = variant === 'featured';
  const isCompact = variant === 'compact';

  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-2xl card-hover',
        isFeatured ? 'glass' : 'glass-dark',
        isCompact ? 'flex gap-4' : ''
      )}
    >
      {/* Image */}
      <Link
        href={`/article/${post.slug}`}
        className={cn(
          'block overflow-hidden',
          isCompact ? 'w-24 h-24 flex-shrink-0 rounded-xl' : 'aspect-video'
        )}
      >
        <div className="relative w-full h-full">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
      </Link>

      {/* Content */}
      <div className={cn('p-5', isCompact && 'p-3 flex-1')}>
        {/* Category Badge */}
        {!isCompact && (
          <Link
            href={`/category/${slugify(post.category)}`}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-cyber-blue/20 text-cyber-blue hover:bg-cyber-blue/30 transition-colors mb-3"
          >
            <Tag className="w-3 h-3" />
            {post.category}
          </Link>
        )}

        {/* Title */}
        <h3
          className={cn(
            'font-display font-bold text-white group-hover:text-cyber-blue transition-colors',
            isFeatured ? 'text-2xl mb-3' : isCompact ? 'text-sm mb-1 line-clamp-2' : 'text-lg mb-2'
          )}
        >
          <Link href={`/article/${post.slug}`}>{post.title}</Link>
        </h3>

        {/* Excerpt */}
        {!isCompact && (
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
        )}

        {/* Meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {!isCompact && (
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={32}
                height={32}
                className="rounded-full ring-2 ring-white/10"
              />
            )}
            <div>
              {!isCompact && (
                <p className="text-sm text-white font-medium">{post.author.name}</p>
              )}
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {post.readingTime} min
                </span>
              </div>
            </div>
          </div>

          {!isCompact && (
            <Link
              href={`/article/${post.slug}`}
              className="p-2 rounded-full bg-white/5 hover:bg-cyber-blue/20 text-gray-400 hover:text-cyber-blue transition-all group-hover:translate-x-1"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/5 to-cyber-purple/5" />
      </div>
    </article>
  );
}
