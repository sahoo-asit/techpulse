'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ArticleCard from '@/components/cards/ArticleCard';
import AdSlot from '@/components/ui/AdSlot';
import { getFeaturedPosts } from '@/data/content';

export default function FeaturedPosts() {
  const featuredPosts = getFeaturedPosts();

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
              Featured <span className="gradient-text">Stories</span>
            </h2>
            <p className="text-gray-400">Deep reads on AI systems, evaluation, tooling, and what breaks in the real world</p>
          </div>
          <Link
            href="/articles"
            className="hidden sm:flex items-center gap-2 text-cyber-blue hover:text-cyber-purple transition-colors group"
          >
            View all
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Featured Post */}
          {featuredPosts[0] && (
            <div className="lg:col-span-2">
              <ArticleCard post={featuredPosts[0]} variant="featured" />
            </div>
          )}

          {/* Sidebar with Ad and Posts */}
          <div className="space-y-6">
            {/* Ad Slot */}
            <AdSlot slotId="SIDEBAR_TOP" sizes="300x250" />
            
            {/* Secondary Featured Posts */}
            {featuredPosts.slice(1, 3).map((post) => (
              <ArticleCard key={post.id} post={post} variant="compact" />
            ))}
          </div>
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
