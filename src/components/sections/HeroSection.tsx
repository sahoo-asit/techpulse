'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Cpu, Globe, Zap } from 'lucide-react';

const floatingIcons = [
  { icon: Cpu, delay: 0 },
  { icon: Globe, delay: 1 },
  { icon: Zap, delay: 2 },
  { icon: Sparkles, delay: 3 },
];

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-cyber-grid bg-grid opacity-30" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyber-blue/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyber-purple/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Floating Icons */}
      {mounted && floatingIcons.map((item, index) => (
        <div
          key={index}
          className="absolute hidden lg:block animate-float opacity-20"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${5 + index * 25}%`,
            animationDelay: `${item.delay}s`,
          }}
        >
          <item.icon className="w-12 h-12 text-cyber-blue" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-slide-down">
          <Sparkles className="w-4 h-4 text-cyber-blue" />
          <span className="text-sm text-gray-300">Exploring Tomorrow&apos;s Technology Today</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 animate-slide-up">
          <span className="text-white">Welcome to </span>
          <span className="gradient-text">TechPulse</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Your gateway to the cutting edge of technology. Discover insights on AI, quantum computing, cybersecurity, and the innovations shaping our future.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Link
            href="/articles"
            className="cyber-button group inline-flex items-center justify-center gap-2"
          >
            <span>Explore Articles</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/subscribe"
            className="px-8 py-3 rounded-lg border border-white/20 text-white hover:bg-white/5 transition-all inline-flex items-center justify-center gap-2"
          >
            <span>Subscribe</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          {[
            { value: '500+', label: 'Articles' },
            { value: '50K+', label: 'Readers' },
            { value: '100+', label: 'Topics' },
            { value: '24/7', label: 'Updates' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-display font-bold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-cyber-blue rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
