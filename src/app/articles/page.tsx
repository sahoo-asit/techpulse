import ArticleCard from '@/components/cards/ArticleCard';
import AdSlot from '@/components/ui/AdSlot';
import { posts } from '@/data/content';

export default function ArticlesPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            All <span className="gradient-text">Articles</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore long-form coverage on agentic AI, LLM evaluation, GenAI-powered QA, RAG, coding assistants, edge AI, and AI in production.
          </p>
        </div>

        {/* Leaderboard Ad */}
        <div className="mb-12">
          <AdSlot slotId="LEADERBOARD" sizes="728x90" className="mx-auto max-w-[728px]" />
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <div key={post.id}>
              <ArticleCard post={post} />
              {/* In-feed Ad after every 6th post */}
              {(index + 1) % 6 === 0 && index !== posts.length - 1 && (
                <div className="mt-6 col-span-full">
                  <AdSlot slotId="IN_ARTICLE" sizes="728x90" className="mx-auto max-w-[728px]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
