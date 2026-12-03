import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  TrendingUp,
  Users,
  Sparkles,
  Check,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';

interface ServicesMatrixProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesMatrix: React.FC<ServicesMatrixProps> = ({ onSelectService }) => {
  const [activeTab, setActiveTab] = useState<string>(SERVICES_DATA[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Layers className="w-5 h-5 text-th-accent-soft" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-th-positive" />;
      case 'Users2':
        return <Users className="w-5 h-5 text-th-secondary" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-th-accent-soft" />;
      default:
        return <Layers className="w-5 h-5 text-th-accent-soft" />;
    }
  };

  const activeService = SERVICES_DATA.find((s) => s.id === activeTab) || SERVICES_DATA[0];

  const getServiceImage = (id: string) => {
    switch (id) {
      case 'fullstack-dev':
        return '/images/projects/appsgrid.jpg';
      case 'meta-ads':
        return '/images/projects/brm.jpg';
      case 'social-management':
        return '/images/projects/volcanos.jpg';
      case 'creative-editing':
        return '/images/studio/creative-studio.jpg';
      default:
        return '/images/projects/appsgrid.jpg';
    }
  };

  return (
    <section id="services" className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-th-section/80 rounded-[2.5rem] border border-th-border my-4 transition-colors duration-300">
      <img
        src="/images/studio/hero-bg-abstract.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.14] dark:opacity-[0.07] pointer-events-none select-none"
      />
      <div className="relative z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-surface border border-th-border text-th-secondary text-xs font-medium shadow-clean-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Services &amp; Capabilities</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em]">
          Full-cycle digital{' '}
          <span className="font-editorial text-[1.06em] text-gradient-coral">
            execution &amp; growth.
          </span>
        </h2>
        <p className="text-th-muted text-sm sm:text-base font-normal">
          Tailored engineering, strategic Meta advertising, social presence stewardship, and high-retention visual storytelling.
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8">
        {SERVICES_DATA.map((service) => {
          const isActive = service.id === activeTab;
          return (
            <button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={`p-5 rounded-3xl text-left transition-all duration-300 border flex flex-col justify-between h-full ${isActive
                ? 'bg-th-surface border-th-accent shadow-clean-md -translate-y-0.5'
                : 'bg-th-surface/70 border-th-border hover:border-th-accent/40'
                }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-2xl bg-th-inset border border-th-border">
                  {getIcon(service.icon)}
                </div>
                {isActive && (
                  <span className="w-2.5 h-2.5 rounded-full bg-th-accent shadow-violet-glow" />
                )}
              </div>
              <div>
                <span className="text-[11px] text-th-muted block font-medium">
                  {service.category}
                </span>
                <span className="text-sm font-medium text-th-text line-clamp-2 mt-0.5 leading-snug">
                  {service.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Service Showcase Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeService.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="clean-card rounded-3xl p-6 sm:p-10 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-th-accent/15 border border-th-accent/30 text-xs text-th-accent-soft font-medium">
                  {activeService.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-th-text tracking-tight">
                  {activeService.title}
                </h3>
                <p className="text-th-muted text-sm sm:text-base leading-relaxed font-normal">
                  {activeService.description}
                </p>
              </div>

              <div className="space-y-3">
                <div className="text-xs text-th-muted font-medium">
                  What’s included in this scope
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-th-inset border border-th-border flex items-start gap-2.5 text-xs text-th-text font-normal"
                    >
                      <Check className="w-4 h-4 text-th-accent-soft shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5 p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-th-accent/10 via-th-inset to-th-secondary/10 border border-th-accent/30">
              <div className="relative h-36 rounded-2xl overflow-hidden border border-th-border bg-th-surface shadow-clean-sm">
                <img
                  src={getServiceImage(activeService.id)}
                  alt={activeService.title}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full bg-th-bg/90 border border-th-border text-[10px] font-medium text-th-text">
                  {activeService.category} Showcase
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-th-text font-medium text-sm">
                  <CheckCircle2 className="w-4 h-4 text-th-positive" />
                  <span>Key Deliverables</span>
                </div>

                <div className="space-y-2.5">
                  {activeService.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-xs text-th-muted font-normal"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-th-secondary shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-th-border space-y-4">
                <div className="flex items-center justify-between text-xs text-th-muted font-normal">
                  <span>Engagement Model</span>
                  <span className="text-th-text font-medium">Milestone or Retainer</span>
                </div>

                <button
                  onClick={() => onSelectService(activeService.title)}
                  className="w-full py-3.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-violet-glow"
                >
                  <span>Inquire About {activeService.title.split(' ')[0]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      </div>
    </section>
  );
};
