import Image from 'next/image';
import { Zap, Globe, Award, Target, Heart, Users } from 'lucide-react';
import { posts, categories, getAllTags } from '@/data/content';

function getStats() {
  const articleCount = posts.length;
  const topicCount = categories.length;
  const tagCount = getAllTags().length;
  
  // Calculate years since first post
  const firstPost = posts.reduce((earliest, post) => {
    const postDate = new Date(post.publishedAt);
    return postDate < earliest ? postDate : earliest;
  }, new Date());
  const yearsActive = Math.max(1, Math.floor((new Date().getTime() - firstPost.getTime()) / (365 * 24 * 60 * 60 * 1000)));
  
  return [
    { value: `${articleCount}`, label: 'Articles Published' },
    { value: `${topicCount}`, label: 'Categories' },
    { value: `${tagCount}`, label: 'Topic Tags' },
    { value: `${yearsActive}+`, label: 'Years Active' },
  ];
}

const values = [
  {
    icon: Target,
    title: 'Innovation First',
    description: 'We focus on cutting-edge technology and emerging trends that shape our digital future.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Our content is shaped by our readers, ensuring we cover what matters most to you.',
  },
  {
    icon: Heart,
    title: 'Passion for Tech',
    description: 'Every article is written with genuine enthusiasm and deep technical knowledge.',
  },
  {
    icon: Award,
    title: 'Quality Content',
    description: 'We maintain the highest standards of accuracy, clarity, and depth in our writing.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl glass neon-glow mb-6">
            <Zap className="w-10 h-10 text-cyber-blue" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            About <span className="gradient-text">TechPulse</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Your trusted source for cutting-edge technology insights, trends, and innovations shaping our digital future.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {getStats().map((stat, index) => (
            <div key={index} className="glass rounded-2xl p-6 text-center card-hover">
              <div className="text-3xl sm:text-4xl font-display font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-6">
              Our <span className="gradient-text">Mission</span>
            </h2>
            <div className="space-y-4 text-gray-300">
              <p>
                At TechPulse, we believe that understanding technology is essential for navigating our rapidly evolving world. Our mission is to make complex tech concepts accessible, engaging, and actionable for everyone.
              </p>
              <p>
                We cover everything from artificial intelligence and quantum computing to cybersecurity and sustainable tech. Our team of passionate writers and industry experts work tirelessly to bring you the most relevant and insightful content.
              </p>
              <p>
                Whether you&apos;re a seasoned developer, a tech enthusiast, or simply curious about the future, TechPulse is your gateway to understanding the innovations that will shape tomorrow.
              </p>
            </div>
          </div>
          <div className="relative h-80 rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop"
              alt="Team working on technology"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14] via-transparent to-transparent" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-white text-center mb-12">
            Our <span className="gradient-text">Values</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="glass-dark rounded-2xl p-6 card-hover">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Global Reach */}
        <div className="glass rounded-2xl p-8 text-center">
          <Globe className="w-12 h-12 text-cyber-blue mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-white mb-4">
            Global <span className="gradient-text">Reach</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            TechPulse reaches readers across 150+ countries, providing technology insights that transcend borders and connect the global tech community.
          </p>
        </div>
      </div>
    </div>
  );
}
