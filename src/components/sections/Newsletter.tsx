'use client';

import { useState } from 'react';
import { Send, Sparkles, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/10 via-cyber-purple/10 to-cyber-pink/10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-purple/10 rounded-full blur-[128px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glass neon-glow mb-6">
          <Sparkles className="w-8 h-8 text-cyber-blue" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
          Stay Ahead of the <span className="gradient-text">Curve</span>
        </h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Get the latest tech insights, exclusive content, and early access to new features delivered straight to your inbox.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-6 py-4 pr-32 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50 focus:ring-2 focus:ring-cyber-blue/20 transition-all"
              required
            />
            <button
              type="submit"
              disabled={isSubmitted}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 rounded-lg bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-medium hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitted ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Done!</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Subscribe</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4 text-cyber-green" />
            No spam, ever
          </span>
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4 text-cyber-green" />
            Unsubscribe anytime
          </span>
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4 text-cyber-green" />
            Weekly digest
          </span>
        </div>
      </div>
    </section>
  );
}
