import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Layout,
  TrendingUp,
  Film,
  Users,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Play,
  Clock
} from 'lucide-react';

interface BentoGridProps {
  onContactClick: () => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ onContactClick }) => {
  const [previewMode, setPreviewMode] = useState<'saas' | 'commerce' | 'portal'>('saas');
  const [pktTime, setPktTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setPktTime(formatted);
      } catch {
        setPktTime('UTC +5');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const previewModes = {
    saas: {
      title: 'Analytics & Operations Suite',
      metricLabel: 'Active Monthly Users',
      metricValue: '14,820',
      growth: '+34.2%',
      bars: [42, 68, 55, 84, 76, 96],
      status: '99.98% Uptime • Custom React + Node',
    },
    commerce: {
      title: 'Headless Checkout Experience',
      metricLabel: 'Checkout Conversion',
      metricValue: '4.85%',
      growth: '+45.0%',
      bars: [35, 48, 64, 72, 88, 94],
      status: 'Stripe + Meta CAPI Synced • Sub-50ms',
    },
    portal: {
      title: 'Client Management Dashboard',
      metricLabel: 'On-Time Sprint Delivery',
      metricValue: '99.4%',
      growth: 'Zero Friction',
      bars: [70, 78, 82, 89, 92, 99],
      status: 'Role-Based Auth • Real-Time Updates',
    },
  };

  const activePreview = previewModes[previewMode];

  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-th-secondary" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em] leading-[1.12]">
            Where custom engineering meets{' '}
            <span className="font-editorial text-[1.06em] text-gradient-clear">
              brand growth.
            </span>
          </h2>
        </div>

        <p className="text-sm sm:text-base text-th-muted font-normal max-w-md leading-relaxed">
          Most specialists handle only one piece of the puzzle. I build the digital product, craft the visual identity, run profitable ads, and manage client relationships end to end.
        </p>
      </div>

      {/* Balanced 4-Column Architectural Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

        {/* CARD 1: Custom Full-Stack Development */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="md:col-span-2 lg:row-span-2 clean-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-th-accent/15 border border-th-accent/30 flex items-center justify-center text-th-accent-soft">
                <Layout className="w-5 h-5" />
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-th-inset border border-th-border text-th-text font-medium">
                1.5+ Years Custom Development
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl text-th-text tracking-tight">
                Custom Full-Stack Web Applications
              </h3>
              <p className="text-sm text-th-muted font-normal mt-1.5 leading-relaxed">
                Tailored web platforms, SaaS dashboards, and e-commerce storefronts engineered from the ground up — designed for clean user experiences and effortless scale.
              </p>
            </div>

            {/* Interactive Product UI Preview */}
            <div className="rounded-2xl bg-th-inset border border-th-border p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-th-border">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>

                <div className="flex items-center gap-1 bg-th-surface p-1 rounded-full border border-th-border">
                  {[
                    { id: 'saas', label: 'SaaS App' },
                    { id: 'commerce', label: 'Storefront' },
                    { id: 'portal', label: 'Client Portal' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setPreviewMode(tab.id as 'saas' | 'commerce' | 'portal')}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all ${previewMode === tab.id
                        ? 'bg-th-accent text-th-accent-fg shadow-sm'
                        : 'text-th-muted hover:text-th-text'
                        }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-th-surface rounded-xl border border-th-border p-4 space-y-4 shadow-clean-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-th-muted font-medium">
                      {activePreview.metricLabel}
                    </div>
                    <div className="font-display text-2xl text-th-text tracking-tight mt-0.5 flex items-baseline gap-2">
                      <span>{activePreview.metricValue}</span>
                      <span className="font-sans text-xs text-th-positive bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">
                        {activePreview.growth}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-th-secondary bg-th-secondary/10 border border-th-secondary/30 px-2.5 py-1 rounded-full shrink-0 font-medium">
                    {activePreview.title}
                  </span>
                </div>

                <div className="flex items-end gap-2 h-20 pt-2">
                  {activePreview.bars.map((height, i) => (
                    <motion.div
                      key={`${previewMode}-${i}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                      className={`flex-1 rounded-t-lg ${i === activePreview.bars.length - 1
                        ? 'bg-gradient-to-t from-th-accent to-th-secondary'
                        : 'bg-th-border hover:bg-th-accent/50 transition-colors'
                        }`}
                    />
                  ))}
                </div>

                <div className="pt-2 border-t border-th-border flex items-center justify-between text-[11px] text-th-muted font-medium">
                  <span>{activePreview.status}</span>
                  <span className="text-th-positive flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Production Ready
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-2.5">
            <div className="text-xs text-th-muted font-medium">
              Core Engineering Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'MongoDB', 'REST APIs', 'Stripe'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs rounded-full bg-th-inset border border-th-border text-th-text hover:text-th-accent-soft hover:border-th-accent/50 transition-colors font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CARD 2: Meta Ads & Paid Growth Marketing */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="md:col-span-2 clean-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-th-positive">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-th-positive font-medium">
                4.6x Average ROAS
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl text-th-text tracking-tight">
                Meta Ads &amp; Customer Acquisition
              </h3>
              <p className="text-sm text-th-muted font-normal mt-1 leading-relaxed">
                Full-funnel Facebook &amp; Instagram advertising built to lower acquisition costs and turn ad spend into predictable revenue.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="p-3 rounded-2xl bg-th-inset border border-th-border flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5 text-th-text font-medium">
                  <span className="w-2 h-2 rounded-full bg-th-secondary" />
                  <span>Awareness &amp; Hook Testing</span>
                </div>
                <span className="text-th-secondary font-medium">+180K Qualified Reach</span>
              </div>

              <div className="p-3 rounded-2xl bg-th-inset border border-th-border flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5 text-th-text font-medium">
                  <span className="w-2 h-2 rounded-full bg-th-accent-soft" />
                  <span>Dynamic Retargeting &amp; CAPI</span>
                </div>
                <span className="text-th-accent-soft font-medium">14.2% Ad CTR</span>
              </div>

              <div className="p-3 rounded-2xl bg-th-inset border border-th-border flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5 text-th-text font-medium">
                  <span className="w-2 h-2 rounded-full bg-th-positive" />
                  <span>Profitable Scale &amp; Conversions</span>
                </div>
                <span className="text-th-positive font-medium">4.6x Avg Return</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CARD 3: Canva & CapCut Creative Studio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.14 }}
          className="clean-card rounded-3xl p-6 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-th-accent/10 border border-th-accent/30 flex items-center justify-center text-th-accent-soft">
                <Film className="w-5 h-5" />
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-th-accent/10 text-th-accent-soft border border-th-accent/30 font-medium">
                850K+ Views
              </span>
            </div>

            <div>
              <h3 className="font-display text-xl text-th-text tracking-tight">
                Canva &amp; CapCut Studio
              </h3>
              <p className="text-xs text-th-muted font-normal mt-1 leading-relaxed">
                High-retention short-form video reels and cohesive brand visuals tailored for social feeds and ad hooks.
              </p>
            </div>

            <div className="relative h-28 rounded-2xl overflow-hidden border border-th-border bg-th-inset">
              <img
                src="/images/studio/creative-studio.jpg"
                alt="Canva & CapCut Creative Studio"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] text-white font-medium">
                <span className="flex items-center gap-1.5">
                  <Play className="w-3 h-3 fill-current" />
                  Reel Timeline
                </span>
                <span>00:28s</span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-th-border flex items-center justify-between text-xs text-th-muted font-medium">
            <span>Reels &bull; Carousels &bull; Brand Kits</span>
          </div>
        </motion.div>

        {/* CARD 4: Social Media, Client Stewardship & Live Clock */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="clean-card rounded-3xl p-6 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-th-secondary/10 border border-th-secondary/30 flex items-center justify-center text-th-secondary">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-th-positive border border-emerald-500/30 font-medium">
                99% Retention
              </span>
            </div>

            <div>
              <h3 className="font-display text-xl text-th-text tracking-tight">
                Page &amp; Client Management
              </h3>
              <p className="text-xs text-th-muted font-normal mt-1 leading-relaxed">
                Consistent social media scheduling, responsive customer inbox handling, and proactive client communication.
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-th-inset border border-th-border">
                <span className="text-th-muted flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-th-secondary" />
                  Live PKT Time
                </span>
                <span className="text-th-text font-mono font-medium">{pktTime || 'UTC +5'}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-th-inset border border-th-border">
                <span className="text-th-muted">Avg. Response</span>
                <span className="text-th-positive font-medium">&lt; 15 mins</span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-th-border">
            <button
              onClick={onContactClick}
              data-cursor="Book Sync"
              className="w-full text-xs text-th-accent-soft hover:opacity-80 flex items-center justify-between font-medium transition-opacity"
            >
              <span>Schedule a Discovery Sync</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
