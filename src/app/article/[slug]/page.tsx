import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Calendar, ArrowLeft, Tag, Share2, Bookmark } from 'lucide-react';
import { getPostBySlug, getRecentPosts, posts, slugify } from '@/data/content';
import ArticleCard from '@/components/cards/ArticleCard';
import AdSlot from '@/components/ui/AdSlot';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const post = getPostBySlug(params.slug);
  const relatedPosts = getRecentPosts(3).filter((p) => p.slug !== params.slug);

  if (!post) {
    notFound();
  }

  const activePost = post!;

  return (
    <article className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src={activePost.coverImage}
          alt={activePost.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14] via-[#0a0a14]/50 to-transparent" />
        
        {/* Back Button */}
        <Link
          href="/"
          className="absolute top-8 left-8 flex items-center gap-2 px-4 py-2 rounded-full glass text-white hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-8">
              {/* Category */}
              <Link
                href={`/category/${slugify(activePost.category)}`}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-cyber-blue/20 text-cyber-blue hover:bg-cyber-blue/30 transition-colors mb-4"
              >
                <Tag className="w-3 h-3" />
                {activePost.category}
              </Link>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
                {activePost.title}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-white/10">
                {/* Author */}
                <div className="flex items-center gap-3">
                  <Image
                    src={activePost.author.avatar}
                    alt={activePost.author.name}
                    width={48}
                    height={48}
                    className="rounded-full ring-2 ring-cyber-blue/30"
                  />
                  <div>
                    <p className="text-white font-medium">{activePost.author.name}</p>
                    <p className="text-sm text-gray-500">{activePost.author.bio}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(activePost.publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {activePost.readingTime} min read
                  </span>
                </div>
              </div>

              {/* Share Actions */}
              <div className="flex items-center gap-4 mb-8">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all">
                  <Bookmark className="w-4 h-4" />
                  Save
                </button>
              </div>

              {/* In-Article Ad */}
              <div className="mb-8">
                <AdSlot slotId="IN_ARTICLE" sizes="728x90" className="mx-auto" />
              </div>

              {/* Content */}
              <div
                className="prose prose-invert prose-lg max-w-none
                  prose-headings:font-display prose-headings:text-white
                  prose-p:text-gray-300 prose-p:leading-relaxed
                  prose-a:text-cyber-blue prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-white
                  prose-code:text-cyber-blue prose-code:bg-white/5 prose-code:px-2 prose-code:py-1 prose-code:rounded
                  prose-pre:bg-white/5 prose-pre:border prose-pre:border-white/10
                  prose-blockquote:border-l-cyber-blue prose-blockquote:bg-white/5 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg"
                dangerouslySetInnerHTML={{ __html: activePost.content }}
              />

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-white/10">
                <h3 className="text-sm font-medium text-gray-400 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {activePost.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/tag/${slugify(tag)}`}
                      className="px-3 py-1 rounded-full text-sm bg-white/5 text-gray-300 hover:bg-cyber-blue/20 hover:text-cyber-blue transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Sidebar Ad */}
            <AdSlot slotId="SIDEBAR_TOP" sizes="300x250" />

            {/* Related Posts */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-display font-bold text-white mb-4">
                Related Articles
              </h3>
              <div className="space-y-4">
                {relatedPosts.map((relatedPost) => (
                  <ArticleCard
                    key={relatedPost.id}
                    post={relatedPost}
                    variant="compact"
                  />
                ))}
              </div>
            </div>

            {/* Sidebar Bottom Ad */}
            <AdSlot slotId="SIDEBAR_BOTTOM" sizes="300x600" />
          </div>
        </div>
      </div>
    </article>
  );
}

