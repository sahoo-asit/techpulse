import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ArticleCard from '@/components/cards/ArticleCard';
import AdSlot from '@/components/ui/AdSlot';
import { getCategoryBySlug, getPostsByCategory, categories, slugify } from '@/data/content';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: slugify(category),
  }));
}

const categoryDescriptions: Record<string, string> = {
  'Agentic AI Systems': 'Autonomy, orchestration, tool use, and what AI agents look like outside polished demos.',
  'LLM Evaluation': 'Benchmarks, regressions, red teaming, and the hard work of trusting model output.',
  'AI Testing': 'How GenAI is changing QA workflows, coverage thinking, and release confidence.',
  'Vector Databases & RAG': 'Retrieval quality, embeddings, chunking strategy, and trustworthy AI knowledge systems.',
  'AI Coding': 'The reality of coding assistants, pair programming with AI, and developer productivity tradeoffs.',
  'Edge AI': 'What changes when intelligence runs on-device instead of waiting for the cloud.',
  'Multimodal AI': 'Products that blend text, image, and voice into one coherent experience.',
  'AI Experiments': 'First-person experiments, failures, surprises, and lessons from using AI in the wild.',
  'AI in Production': 'Why AI pilots stall, where teams lose trust, and how operations shape outcomes.',
  'AI Tooling': 'Reviews, comparisons, and grounded takes on what tools are actually useful.',
  'AI Economics': 'The cost, ROI, and hidden maintenance burden behind AI adoption in engineering.',
};

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const activeCategory = category!;
  const categoryPosts = getPostsByCategory(activeCategory);
  const relatedCategories = categories
    .filter((item) => item !== activeCategory)
    .slice(0, 4);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-sm text-cyber-blue hover:text-cyber-purple transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to categories
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="glass rounded-3xl p-8">
              <div className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-cyber-blue/20 text-cyber-blue mb-4">
                Category Focus
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
                {activeCategory}
              </h1>
              <p className="text-lg text-gray-400 max-w-3xl">
                {categoryDescriptions[activeCategory] || 'Explore articles in this category.'}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categoryPosts.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <AdSlot slotId="SIDEBAR_TOP" sizes="300x250" />

            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-display font-bold text-white mb-4">
                Explore More Topics
              </h2>
              <div className="space-y-3">
                {relatedCategories.map((item) => (
                  <Link
                    key={item}
                    href={`/category/${slugify(item)}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300 hover:border-cyber-blue/40 hover:text-white transition-all"
                  >
                    <span>{item}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>

            <AdSlot slotId="SIDEBAR_BOTTOM" sizes="300x600" />
          </aside>
        </div>
      </div>
    </div>
  );
}
