import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import ArticleCard from '@/components/cards/ArticleCard';
import AdSlot from '@/components/ui/AdSlot';
import { getAllTags, getPostsByTag, getTagBySlug, slugify } from '@/data/content';

interface TagPageProps {
  params: {
    slug: string;
  };
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({
    slug: slugify(tag),
  }));
}

export default function TagPage({ params }: TagPageProps) {
  const tag = getTagBySlug(params.slug);

  if (!tag) {
    notFound();
  }

  const activeTag = tag!;
  const taggedPosts = getPostsByTag(activeTag);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm text-cyber-blue hover:text-cyber-purple transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to articles
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="glass rounded-3xl p-8">
              <div className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-cyber-purple/20 text-cyber-purple mb-4">
                Topic Tag
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
                #{activeTag}
              </h1>
              <p className="text-lg text-gray-400 max-w-3xl">
                Every article tagged with <span className="text-white">#{activeTag}</span>, collected so readers can follow one idea across tools, workflows, and production lessons.
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {taggedPosts.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <AdSlot slotId="SIDEBAR_TOP" sizes="300x250" />
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-display font-bold text-white mb-3">
                Why tags matter here
              </h2>
              <p className="text-sm leading-6 text-gray-400">
                Tags connect ideas across categories, so readers can track themes like evaluation, productivity, reliability, or adoption without being locked into a single section of the site.
              </p>
            </div>
            <AdSlot slotId="SIDEBAR_BOTTOM" sizes="300x600" />
          </aside>
        </div>
      </div>
    </div>
  );
}
