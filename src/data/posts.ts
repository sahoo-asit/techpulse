export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: Author;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
}

export interface Author {
  name: string;
  avatar: string;
  bio: string;
}

export const authors: Record<string, Author> = {
  asit: {
    name: 'Asit Sahoo',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Tech enthusiast and software developer passionate about the future of technology.',
  },
};

export const posts: Post[] = [
  {
    id: '1',
    title: 'The Future of AI: What to Expect in 2026 and Beyond',
    slug: 'future-of-ai-2026',
    excerpt: 'Artificial Intelligence is evolving at an unprecedented pace. Discover the groundbreaking developments that will shape our world.',
    content: `
      <p>Artificial Intelligence has moved from science fiction to everyday reality. In 2026, we're witnessing transformations that were unimaginable just a few years ago.</p>
      
      <h2>The Rise of Multimodal AI</h2>
      <p>Modern AI systems can now seamlessly process text, images, audio, and video simultaneously. This convergence is enabling applications that understand context in ways that mirror human cognition.</p>
      
      <h2>AI in Healthcare</h2>
      <p>From early disease detection to personalized treatment plans, AI is revolutionizing healthcare. Machine learning models can now predict health issues before symptoms appear, potentially saving millions of lives.</p>
      
      <h2>The Ethics Question</h2>
      <p>As AI becomes more powerful, questions about ethics, bias, and control become increasingly important. The tech community is working on frameworks to ensure AI development benefits humanity.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
    category: 'Artificial Intelligence',
    tags: ['AI', 'Machine Learning', 'Future Tech', 'Innovation'],
    author: authors.asit,
    publishedAt: '2026-03-28',
    readingTime: 8,
    featured: true,
  },
  {
    id: '2',
    title: 'Quantum Computing: Breaking the Boundaries of Classical Computing',
    slug: 'quantum-computing-breakthrough',
    excerpt: 'Quantum computers are no longer theoretical. Learn how they\'re solving problems that would take classical computers millennia.',
    content: `
      <p>Quantum computing represents a fundamental shift in how we process information. Unlike classical bits, quantum bits (qubits) can exist in multiple states simultaneously.</p>
      
      <h2>Recent Breakthroughs</h2>
      <p>Major tech companies have achieved quantum supremacy, solving specific problems faster than any classical supercomputer could.</p>
      
      <h2>Real-World Applications</h2>
      <p>From drug discovery to financial modeling, quantum computers are beginning to tackle problems that were previously unsolvable.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop',
    category: 'Quantum Computing',
    tags: ['Quantum', 'Computing', 'Science', 'Technology'],
    author: authors.asit,
    publishedAt: '2026-03-25',
    readingTime: 6,
    featured: true,
  },
  {
    id: '3',
    title: 'Web Development in 2026: The New Stack',
    slug: 'web-development-2026',
    excerpt: 'The web development landscape has transformed. Explore the tools and frameworks defining modern web development.',
    content: `
      <p>Web development continues to evolve at a rapid pace. The tools and frameworks we use today are vastly different from just a few years ago.</p>
      
      <h2>The Rise of Edge Computing</h2>
      <p>Edge functions and serverless architectures have become the norm, enabling faster, more responsive applications.</p>
      
      <h2>AI-Powered Development</h2>
      <p>AI assistants are now integral to the development workflow, helping developers write better code faster.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop',
    category: 'Web Development',
    tags: ['Web Dev', 'JavaScript', 'React', 'Next.js'],
    author: authors.asit,
    publishedAt: '2026-03-22',
    readingTime: 5,
    featured: false,
  },
  {
    id: '4',
    title: 'Cybersecurity Trends: Protecting the Digital Frontier',
    slug: 'cybersecurity-trends-2026',
    excerpt: 'As technology advances, so do cyber threats. Stay ahead with the latest security practices and technologies.',
    content: `
      <p>In an increasingly connected world, cybersecurity has never been more critical. New threats emerge daily, requiring constant vigilance.</p>
      
      <h2>Zero Trust Architecture</h2>
      <p>The "never trust, always verify" approach has become the gold standard for enterprise security.</p>
      
      <h2>AI in Security</h2>
      <p>Machine learning models can now detect and respond to threats in real-time, often before human analysts notice them.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop',
    category: 'Cybersecurity',
    tags: ['Security', 'Privacy', 'Hacking', 'Protection'],
    author: authors.asit,
    publishedAt: '2026-03-20',
    readingTime: 7,
    featured: false,
  },
  {
    id: '5',
    title: 'The Metaverse: Beyond the Hype',
    slug: 'metaverse-reality-check',
    excerpt: 'Separating fact from fiction in the metaverse space. What\'s real, what\'s possible, and what\'s still science fiction.',
    content: `
      <p>The metaverse has been one of the most hyped concepts in tech. But what's actually happening beyond the marketing?</p>
      
      <h2>Current State of VR/AR</h2>
      <p>Hardware has improved dramatically, with lighter headsets and better resolution making extended use practical.</p>
      
      <h2>Enterprise Applications</h2>
      <p>While consumer adoption varies, businesses are finding real value in virtual collaboration and training.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&h=400&fit=crop',
    category: 'Virtual Reality',
    tags: ['Metaverse', 'VR', 'AR', 'Future'],
    author: authors.asit,
    publishedAt: '2026-03-18',
    readingTime: 6,
    featured: true,
  },
  {
    id: '6',
    title: 'Sustainable Tech: Green Innovation for a Better Future',
    slug: 'sustainable-tech-innovation',
    excerpt: 'Technology is playing a crucial role in fighting climate change. Discover the innovations making a difference.',
    content: `
      <p>The tech industry is increasingly focused on sustainability, from energy-efficient data centers to carbon-neutral operations.</p>
      
      <h2>Green Data Centers</h2>
      <p>Major cloud providers are achieving carbon neutrality through renewable energy and innovative cooling solutions.</p>
      
      <h2>Circular Economy in Tech</h2>
      <p>Companies are designing products for longevity and recyclability, reducing electronic waste.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop',
    category: 'Sustainability',
    tags: ['Green Tech', 'Climate', 'Innovation', 'Environment'],
    author: authors.asit,
    publishedAt: '2026-03-15',
    readingTime: 5,
    featured: false,
  },
];

export const categories = [
  'Artificial Intelligence',
  'Quantum Computing',
  'Web Development',
  'Cybersecurity',
  'Virtual Reality',
  'Sustainability',
  'Blockchain',
  'IoT',
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getFeaturedPosts(): Post[] {
  return posts.filter((post) => post.featured);
}

export function getPostsByCategory(category: string): Post[] {
  return posts.filter((post) => post.category === category);
}

export function getRecentPosts(limit: number = 5): Post[] {
  return [...posts]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}
