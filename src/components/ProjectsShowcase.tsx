import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  TrendingUp,
  Search,
  Play,
  Sparkles,
  X
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';
import { VercelIcon, GitHubAppIcon } from './SocialIcons';

interface ProjectsShowcaseProps {
  externalProjectId?: string | null;
  onClearExternalProject?: () => void;
}

const TECH_FILTER_CHIPS = [
  'All Stack',
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Meta Ads Manager',
  'CapCut Pro',
];

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  externalProjectId,
  onClearExternalProject,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('all');
  const [selectedTech, setSelectedTech] = useState<string>('All Stack');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  useEffect(() => {
    if (externalProjectId) {
      const match = PROJECTS_DATA.find((p) => p.id === externalProjectId);
      if (match) {
        setActiveProjectModal(match);
      }
      onClearExternalProject?.();
    }
  }, [externalProjectId, onClearExternalProject]);

  const filterTabs: { id: ProjectCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Projects', count: PROJECTS_DATA.length },
    {
      id: 'web',
      label: 'Web & SaaS',
      count: PROJECTS_DATA.filter((p) => p.category === 'web').length,
    },
    {
      id: 'ecommerce',
      label: 'E-Commerce',
      count: PROJECTS_DATA.filter((p) => p.category === 'ecommerce').length,
    },
    {
      id: 'growth',
      label: 'Marketing & Creative',
      count: PROJECTS_DATA.filter((p) => p.category === 'growth').length,
    },
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((p) => {
      const matchCat = selectedFilter === 'all' || p.category === selectedFilter;
      const matchTech =
        selectedTech === 'All Stack' ||
        p.tags.some((t) => t.toLowerCase() === selectedTech.toLowerCase());
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchTech && matchSearch;
    });
  }, [selectedFilter, selectedTech, searchQuery]);

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Editorial Header & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
              <Layers className="w-3.5 h-3.5 text-th-secondary" />
              <span>Deployed Work &amp; Case Studies</span>
            </div>

            <a
              href={PERSONAL_INFO.vercel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-th-surface hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border text-xs font-medium transition-colors"
            >
              <VercelIcon className="w-3 h-3" />
              <span>Vercel Profile</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-th-surface hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border text-xs font-medium transition-colors"
            >
              <GitHubAppIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em]">
            Live projects across{' '}
            <span className="font-editorial text-[1.06em] text-gradient-clear">
              product &amp; growth.
            </span>
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-th-surface p-1.5 rounded-full border border-th-border shadow-clean-sm w-fit">
          {filterTabs.map((tab) => {
            const isActive = selectedFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${isActive
                  ? 'bg-th-accent text-th-accent-fg shadow-violet-glow'
                  : 'text-th-muted hover:text-th-text'
                  }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] ${isActive ? 'opacity-85' : 'text-th-subtle'}`}>
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Tech Stack Filter Strip */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 p-3 rounded-2xl bg-th-surface/80 border border-th-border shadow-clean-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-th-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title or stack..."
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-th-inset border border-th-border text-xs text-th-text placeholder-th-subtle focus:outline-none focus:border-th-accent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-th-subtle hover:text-th-text"
              aria-label="Clear project search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {TECH_FILTER_CHIPS.map((chip) => {
            const isActive = selectedTech === chip;
            return (
              <button
                key={chip}
                onClick={() => setSelectedTech(chip)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors ${isActive
                  ? 'bg-th-accent/15 border-th-accent text-th-text'
                  : 'bg-th-inset/70 border-th-border text-th-muted hover:text-th-text hover:border-th-accent/40'
                  }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated 3-Column Gallery */}
      {filteredProjects.length === 0 ? (
        <div className="clean-card rounded-3xl p-12 text-center space-y-3">
          <p className="text-sm text-th-muted">
            No projects matched your current filter combination.
          </p>
          <button
            onClick={() => {
              setSelectedFilter('all');
              setSelectedTech('All Stack');
              setSearchQuery('');
            }}
            className="px-5 py-2 rounded-full bg-th-accent text-th-accent-fg text-xs font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="clean-card rounded-3xl overflow-hidden flex flex-col justify-between group"
              >
                {/* Screenshot Showcase */}
                <div
                  onClick={() => setActiveProjectModal(project)}
                  data-cursor="Case Study"
                  className="relative h-52 w-full overflow-hidden bg-th-inset cursor-pointer border-b border-th-border"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  {/* Category Tag */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded-full bg-th-bg/90 backdrop-blur-md border border-th-border text-[11px] text-th-text font-medium shadow-clean-sm">
                      {project.categoryLabel}
                    </span>
                  </div>

                  {/* Metric Callout */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-th-bg/90 backdrop-blur-md border border-th-accent/40 text-[11px] text-th-accent-soft font-medium shadow-clean-sm">
                      {project.metrics}
                    </span>
                    {project.beforeAfter && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-th-bg/90 backdrop-blur-md border border-emerald-500/40 text-[10px] text-th-positive font-medium shadow-clean-sm">
                        <TrendingUp className="w-3 h-3" />
                        Case Study
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <h3
                      onClick={() => setActiveProjectModal(project)}
                      className="font-display text-lg sm:text-xl text-th-text group-hover:text-th-accent-soft transition-colors leading-snug cursor-pointer"
                    >
                      {project.title}
                    </h3>
                    <p className="text-th-muted text-xs line-clamp-3 leading-relaxed font-normal">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Clickable Tech Stack Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            if (TECH_FILTER_CHIPS.includes(tag)) {
                              setSelectedTech(tag);
                            }
                          }}
                          className="px-2.5 py-0.5 rounded-full text-[11px] bg-th-inset border border-th-border text-th-muted hover:text-th-accent-soft transition-colors font-medium"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>

                    {/* Card Footer Actions */}
                    <div className="pt-3 border-t border-th-border flex items-center justify-between gap-2 text-xs">
                      <button
                        onClick={() => setActiveProjectModal(project)}
                        data-cursor="Open Details"
                        className="text-th-text font-medium flex items-center gap-1 hover:text-th-accent-soft transition-colors"
                      >
                        <span>{project.beforeAfter || project.challenge ? 'View Case Study' : 'Overview'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="Visit Site"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-th-accent/15 hover:bg-th-accent text-th-accent-soft hover:text-th-accent-fg border border-th-accent/30 hover:border-th-accent font-medium transition-colors"
                        >
                          <span>Live Link</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Case Study Modal rendered in document.body portal above Navbar & floating docks */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeProjectModal && (
              <div
                onClick={() => setActiveProjectModal(null)}
                className="fixed inset-0 z-[62] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm print:hidden"
              >
                <motion.div
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  className="bg-th-surface border border-th-border rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
                >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs text-th-secondary font-medium">
                    {activeProjectModal.categoryLabel}
                  </span>
                  <h3 className="font-display text-2xl text-th-text mt-1 tracking-tight">
                    {activeProjectModal.title}
                  </h3>
                  <p className="text-xs text-th-muted mt-1">
                    {activeProjectModal.tagline}
                  </p>
                </div>
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="w-8 h-8 rounded-full bg-th-inset border border-th-border text-th-muted hover:text-th-text flex items-center justify-center text-sm shrink-0"
                >
                  ✕
                </button>
              </div>

              <div className="relative h-64 rounded-2xl overflow-hidden bg-th-inset border border-th-border">
                <img
                  src={activeProjectModal.image}
                  alt={activeProjectModal.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-th-bg/90 text-xs text-th-accent-soft font-medium border border-th-accent/40 shadow-clean-sm">
                  {activeProjectModal.metrics}
                </div>
              </div>

              {/* Creative Reel Preview Card (for Canva/CapCut Studio) */}
              {activeProjectModal.reelPreview && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-th-accent/15 via-th-inset to-th-secondary/15 border border-th-accent/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-14 rounded-xl bg-th-surface border border-th-accent/40 flex items-center justify-center shrink-0 shadow-clean-sm">
                      <Play className="w-4 h-4 text-th-accent-soft fill-current" />
                    </div>
                    <div>
                      <div className="text-[10px] font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Short-Form Reel Showcase
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-th-text mt-0.5">
                        {activeProjectModal.reelPreview.hookTitle}
                      </div>
                      <div className="text-[11px] text-th-muted">
                        {activeProjectModal.reelPreview.format}
                      </div>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-end gap-2 sm:gap-0.5 shrink-0">
                    <span className="text-xs font-semibold text-th-positive">
                      {activeProjectModal.reelPreview.watchRetention}
                    </span>
                    <span className="text-[11px] font-mono text-th-muted">
                      {activeProjectModal.reelPreview.duration}
                    </span>
                  </div>
                </div>
              )}

              {/* Challenge & Solution Storytelling */}
              {(activeProjectModal.challenge || activeProjectModal.solution) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeProjectModal.challenge && (
                    <div className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-1.5">
                      <div className="text-[11px] font-medium text-th-secondary uppercase tracking-wider">
                        The Challenge
                      </div>
                      <p className="text-xs text-th-muted leading-relaxed">
                        {activeProjectModal.challenge}
                      </p>
                    </div>
                  )}
                  {activeProjectModal.solution && (
                    <div className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-1.5">
                      <div className="text-[11px] font-medium text-th-accent-soft uppercase tracking-wider">
                        The Solution
                      </div>
                      <p className="text-xs text-th-muted leading-relaxed">
                        {activeProjectModal.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Before / After Impact Comparison */}
              {activeProjectModal.beforeAfter && (
                <div className="space-y-2.5">
                  <div className="text-xs text-th-positive font-medium flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Before vs. After Measurable Impact</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeProjectModal.beforeAfter.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-th-inset border border-th-border space-y-1.5"
                      >
                        <div className="text-[11px] text-th-muted">{item.label}</div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-th-subtle line-through">{item.before}</span>
                          <span className="text-th-positive font-semibold">{item.after}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <div className="text-xs text-th-muted font-medium">Project Overview</div>
                <p className="text-th-text/90 text-sm leading-relaxed font-normal">
                  {activeProjectModal.description}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-th-muted font-medium">Tech Stack</div>
                <div className="flex flex-wrap gap-1.5">
                  {activeProjectModal.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs bg-th-accent/15 text-th-accent-soft border border-th-accent/30 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {activeProjectModal.deliverables && (
                <div className="space-y-2.5">
                  <div className="text-xs text-th-muted font-medium">
                    Key Deliverables &amp; Highlights
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeProjectModal.deliverables.map((deliv, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-th-text font-normal">
                        <CheckCircle2 className="w-3.5 h-3.5 text-th-positive shrink-0" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-th-border flex flex-wrap items-center justify-between gap-3">
                {activeProjectModal.liveUrl ? (
                  <span className="text-xs text-th-muted truncate max-w-[260px]">
                    {activeProjectModal.liveUrl}
                  </span>
                ) : <span />}

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setActiveProjectModal(null)}
                    className="px-5 py-2 rounded-full bg-th-inset hover:bg-th-elevated border border-th-border text-xs font-medium text-th-text"
                  >
                    Close
                  </button>
                  {activeProjectModal.liveUrl && (
                    <a
                      href={activeProjectModal.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg font-medium text-xs flex items-center gap-1.5 transition-colors shadow-violet-glow"
                    >
                      <span>Open Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
