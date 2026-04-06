'use client';

import type { ComponentType } from 'react';
import Link from 'next/link';
import { 
  Brain, 
  Atom, 
  Code2, 
  Shield, 
  Glasses, 
  Leaf, 
  Blocks, 
  Wifi 
} from 'lucide-react';
import { categories, posts, slugify } from '@/data/content';

const categoryIcons: Record<string, ComponentType<{ className?: string }>> = {
  'Agentic AI Systems': Brain,
  'LLM Evaluation': Atom,
  'AI Testing': Shield,
  'Vector Databases & RAG': Blocks,
  'AI Coding': Code2,
  'Edge AI': Wifi,
  'Multimodal AI': Glasses,
  'AI Experiments': Leaf,
  'AI in Production': Shield,
  'AI Tooling': Blocks,
  'AI Economics': Atom,
};

const categoryColors: Record<string, string> = {
  'Agentic AI Systems': 'from-blue-500 to-cyan-500',
  'LLM Evaluation': 'from-purple-500 to-pink-500',
  'AI Testing': 'from-red-500 to-orange-500',
  'Vector Databases & RAG': 'from-amber-500 to-yellow-500',
  'AI Coding': 'from-green-500 to-emerald-500',
  'Edge AI': 'from-teal-500 to-cyan-500',
  'Multimodal AI': 'from-indigo-500 to-violet-500',
  'AI Experiments': 'from-lime-500 to-green-500',
  'AI in Production': 'from-fuchsia-500 to-rose-500',
  'AI Tooling': 'from-sky-500 to-blue-500',
  'AI Economics': 'from-orange-500 to-amber-500',
};

export default function Categories() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
            Explore <span className="gradient-text">Categories</span>
          </h2>
          <p className="text-gray-400">Browse the AI beats shaping how products are built, tested, shipped, and judged</p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = categoryIcons[category] || Brain;
            const gradient = categoryColors[category] || 'from-gray-500 to-gray-600';
            const articleCount = posts.filter((post) => post.category === category).length;
            
            return (
              <Link
                key={category}
                href={`/category/${slugify(category)}`}
                className="group relative p-6 rounded-2xl glass-dark overflow-hidden card-hover"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Category Name */}
                <h3 className="font-semibold text-white group-hover:text-cyber-blue transition-colors">
                  {category}
                </h3>
                
                {/* Article Count */}
                <p className="text-sm text-gray-500 mt-1">{articleCount} article{articleCount === 1 ? '' : 's'}</p>
                
                {/* Corner Accent */}
                <div className={`absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br ${gradient} opacity-20 rounded-full blur-xl group-hover:opacity-40 transition-opacity`} />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
