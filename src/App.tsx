import React, { useState } from 'react';
import { Bitcoin, Copy, CheckCircle2, ShieldCheck, Zap, Globe, ArrowRight, Gift, ChevronRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';

const AFFILIATE_LINK = "https://www.binance.com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_JD25L&utm_source=default";
const REFERRAL_CODE = "GRO_28502_JD25L";

export default function App() {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(REFERRAL_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const scrollToGuide = () => {
    document.getElementById('lead-magnet')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-yellow-500/30 selection:text-yellow-100">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-500 text-slate-950 p-1.5 rounded-full">
              <Bitcoin className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">CryptoStart</span>
          </div>
          <a 
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-500 hover:bg-yellow-400 text-slate-950 px-4 py-2 rounded-lg font-semibold transition-colors text-sm sm:text-base"
          >
            Claim Bonus
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
            </span>
            SPECIAL PROMO
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
          >
            Start Your Crypto Journey <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              The Smart Way.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
          >
            Join the world's largest exchange. Get a <strong className="text-slate-200">10% lifetime discount</strong> on fees and unlock <strong className="text-slate-200">3 exclusive Trading Boosts</strong> when you sign up today.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <a 
              href={AFFILIATE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-slate-950 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 active:scale-95"
            >
              Create Free Account <ArrowRight className="w-5 h-5" />
            </a>
            <button 
              onClick={scrollToGuide}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
            >
              Get Free Guide
            </button>
          </motion.div>

          {/* Referral Code Box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-md mx-auto bg-slate-900/50 border border-slate-800 p-4 rounded-2xl backdrop-blur-sm"
          >
            <p className="text-sm text-slate-400 mb-2">Use this code during registration:</p>
            <div className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-xl p-2 pl-4">
              <code className="text-yellow-500 font-mono text-lg font-bold tracking-wider">
                {REFERRAL_CODE}
              </code>
              <button 
                onClick={handleCopy}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trading Boost Milestones */}
      <section className="py-24 bg-slate-900/50 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Unlock Trading Boosts</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Complete simple milestones within your first 14 days to earn exclusive rewards.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { vol: "$100", desc: "First Trade Milestone" },
              { vol: "$500", desc: "Active Trader Milestone" },
              { vol: "$1,000", desc: "Pro Trader Milestone" }
            ].map((milestone, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-yellow-500/50 transition-colors"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Gift className="w-24 h-24 text-yellow-500" />
                </div>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1 bg-yellow-500/10 text-yellow-500 text-xs font-bold px-2 py-1 rounded mb-4">
                    <Zap className="w-3 h-3" /> + Boost Reward
                  </div>
                  <h3 className="text-3xl font-black mb-1">{milestone.vol}</h3>
                  <p className="text-slate-400 text-sm mb-6">Trading Volume</p>
                  <p className="text-slate-300 font-medium flex items-center gap-2">
                    {milestone.desc} <ChevronRight className="w-4 h-4 text-yellow-500" />
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Industry-Leading Security</h3>
              <p className="text-slate-400 leading-relaxed">Your funds are protected by the Secure Asset Fund for Users (SAFU). Trade with complete peace of mind.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Maximum Efficiency</h3>
              <p className="text-slate-400 leading-relaxed">Enjoy some of the lowest trading fees in the market. Keep more of your profits with every single trade.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Global Access</h3>
              <p className="text-slate-400 leading-relaxed">Access over 350+ cryptocurrencies. Build your diverse portfolio on the world's most liquid exchange.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnet */}
      <section id="lead-magnet" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/crypto/1920/1080?blur=10')] opacity-5 mix-blend-overlay pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">New to Crypto?</h2>
            <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
              Get our free <strong className="text-slate-200">"3 Steps to Your First Bitcoin"</strong> PDF guide. Learn the basics of secure trading and portfolio management.
            </p>
            
            {subscribed ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/10 border border-green-500/20 text-green-400 p-6 rounded-xl flex flex-col items-center gap-3"
              >
                <CheckCircle2 className="w-10 h-10" />
                <p className="font-medium text-lg">Success! Check your inbox for the guide.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address" 
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all"
                  />
                </div>
                <button 
                  type="submit"
                  className="bg-yellow-500 hover:bg-yellow-400 text-slate-950 px-6 py-3 rounded-xl font-bold transition-colors whitespace-nowrap"
                >
                  Send My Guide
                </button>
              </form>
            )}
            <p className="text-xs text-slate-500 mt-4">We respect your privacy. No spam, ever.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-slate-800 text-slate-400 p-1.5 rounded-full">
                  <Bitcoin className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold text-slate-300">CryptoStart</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                Empowering the next generation of crypto investors with smart tools, secure platforms, and exclusive trading benefits.
              </p>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-slate-300 font-semibold mb-2 text-sm uppercase tracking-wider">Affiliate Disclosure</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  This page contains affiliate links. If you use these links to register, we may earn a commission at no additional cost to you. The 10% fee discount is applied automatically when using the provided referral code.
                </p>
              </div>
              <div>
                <h4 className="text-slate-300 font-semibold mb-2 text-sm uppercase tracking-wider">Risk Warning</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Cryptocurrency trading is subject to high market risk. Please make your trades cautiously. You are advised that Binance is not responsible for your trading losses. Past performance is not a reliable indicator of future performance. The value of your investment can go down as well as up.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800/50 text-center flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-600 text-sm">
              &copy; {new Date().getFullYear()} CryptoStart. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
