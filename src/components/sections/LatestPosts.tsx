'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ArticleCard from '@/components/cards/ArticleCard';
import AdSlot from '@/components/ui/AdSlot';
import { getRecentPosts } from '@/data/content';

export default function LatestPosts() {
  const recentPosts = getRecentPosts(6);

  return (
    <section className="py-20 relative">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-blue/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
              Latest <span className="gradient-text">Articles</span>
            </h2>
            <p className="text-gray-400">Fresh analysis on AI products, tools, failures, workflows, and emerging patterns</p>
          </div>
          <Link
            href="/articles"
            className="hidden sm:flex items-center gap-2 text-cyber-blue hover:text-cyber-purple transition-colors group"
          >
            View all
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Leaderboard Ad */}
        <div className="mb-12">
          <AdSlot slotId="LEADERBOARD" sizes="728x90" className="mx-auto max-w-[728px]" />
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPosts.map((post, index) => (
            <div key={post.id}>
              <ArticleCard post={post} />
              {/* In-feed Ad after 3rd post */}
              {index === 2 && (
                <div className="mt-6 lg:hidden">
                  <AdSlot slotId="IN_ARTICLE" sizes="300x250" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile View All Link */}
        <Link
          href="/articles"
          className="sm:hidden flex items-center justify-center gap-2 mt-8 text-cyber-blue hover:text-cyber-purple transition-colors"
        >
          View all articles
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
