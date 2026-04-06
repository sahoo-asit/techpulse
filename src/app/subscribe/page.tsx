'use client';

import { useState } from 'react';
import { Mail, Check, Sparkles, Bell, Zap, Gift } from 'lucide-react';

const benefits = [
  {
    icon: Bell,
    title: 'Weekly Digest',
    description: 'Get the best articles delivered to your inbox every week.',
  },
  {
    icon: Zap,
    title: 'Early Access',
    description: 'Be the first to read new articles before anyone else.',
  },
  {
    icon: Gift,
    title: 'Exclusive Content',
    description: 'Access subscriber-only articles and resources.',
  },
];

export default function SubscribePage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-cyber-green/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-cyber-green" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-4">
            You&apos;re Subscribed!
          </h1>
          <p className="text-gray-400 mb-8">
            Thank you for subscribing to TechPulse. Check your inbox for a confirmation email.
          </p>
          <a
            href="/"
            className="cyber-button inline-flex items-center gap-2"
          >
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glass neon-glow mb-6">
            <Sparkles className="w-8 h-8 text-cyber-blue" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            Stay <span className="gradient-text">Connected</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of tech enthusiasts and get the latest insights delivered straight to your inbox.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Benefits */}
          <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-white mb-6">
              What You&apos;ll Get
            </h2>
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4 glass-dark rounded-xl p-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Check className="w-4 h-4 text-cyber-green" />
                No spam, ever
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Check className="w-4 h-4 text-cyber-green" />
                Unsubscribe anytime
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Check className="w-4 h-4 text-cyber-green" />
                Free forever
              </div>
            </div>
          </div>

          {/* Subscribe Form */}
          <div className="glass rounded-2xl p-8">
            <h2 className="text-2xl font-display font-bold text-white mb-6">
              Subscribe Now
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 pl-12 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50 focus:ring-2 focus:ring-cyber-blue/20 transition-all"
                    required
                  />
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Subscribe to TechPulse
              </button>
            </form>

            <p className="mt-4 text-xs text-gray-500 text-center">
              By subscribing, you agree to our Privacy Policy and Terms of Service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
