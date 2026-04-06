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
  Wifi,
  ArrowRight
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

const categoryDescriptions: Record<string, string> = {
  'Agentic AI Systems': 'Autonomy, tool use, orchestration, and the operational reality of AI agents.',
  'LLM Evaluation': 'How to test, benchmark, red-team, and trust large language model behavior.',
  'AI Testing': 'GenAI-powered QA, defect discovery, coverage strategy, and release confidence.',
  'Vector Databases & RAG': 'Retrieval quality, chunking, embeddings, and trustworthy knowledge systems.',
  'AI Coding': 'Developer productivity, pair-programming workflows, and code generation tradeoffs.',
  'Edge AI': 'On-device inference, privacy-first experiences, and hybrid AI architectures.',
  'Multimodal AI': 'Text, image, and voice systems that behave like real product experiences.',
  'AI Experiments': 'First-person trials, failures, surprises, and lessons from real-world AI usage.',
  'AI in Production': 'Monitoring, adoption, governance, and why promising AI pilots collapse.',
  'AI Tooling': 'Tool reviews, workflows, and what is actually useful in crowded AI categories.',
  'AI Economics': 'The hidden cost structure and ROI math behind AI adoption in engineering.',
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            Browse <span className="gradient-text">Categories</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore the editorial pillars behind the site: practical AI systems, evaluation, tooling, production failures, and developer reality.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = categoryIcons[category] || Brain;
            const gradient = categoryColors[category] || 'from-gray-500 to-gray-600';
            const description = categoryDescriptions[category] || 'Explore articles in this category.';
            const articleCount = posts.filter((post) => post.category === category).length;
            
            return (
              <Link
                key={category}
                href={`/category/${slugify(category)}`}
                className="group relative p-6 rounded-2xl glass overflow-hidden card-hover"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                
                {/* Category Name */}
                <h3 className="text-xl font-semibold text-white group-hover:text-cyber-blue transition-colors mb-2">
                  {category}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 text-sm mb-4">{description}</p>
                
                {/* Article Count & Arrow */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{articleCount} article{articleCount === 1 ? '' : 's'}</span>
                  <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-cyber-blue group-hover:translate-x-1 transition-all" />
                </div>
                
                {/* Corner Accent */}
                <div className={`absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br ${gradient} opacity-20 rounded-full blur-xl group-hover:opacity-40 transition-opacity`} />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
