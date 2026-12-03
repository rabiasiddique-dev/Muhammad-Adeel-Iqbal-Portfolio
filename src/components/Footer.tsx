import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  VercelIcon,
  GitHubAppIcon,
  LinkedInAppIcon,
  FacebookAppIcon,
  WhatsAppAppIcon
} from './SocialIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-th-border bg-th-section/90 pt-14 pb-20 sm:pb-14 px-4 sm:px-6 lg:px-8 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Personal Brand */}
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-th-accent to-th-secondary p-[1.5px]">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full rounded-full object-cover object-[50%_18%] bg-th-bg"
                />
              </div>
              <span className="font-medium text-base text-th-text">
                Rabia <span className="font-editorial text-lg text-th-accent-soft">Siddique</span>
              </span>
            </div>
            <p className="text-xs text-th-muted leading-relaxed font-normal">
              Full-Stack Custom Developer (1.5+ Years), Meta Ads Growth Strategist, Social Media &amp; Client Manager, and Canva &amp; CapCut Creative Producer.
            </p>
            <div className="text-xs text-th-muted pt-1">
              {PERSONAL_INFO.phone} &bull; {PERSONAL_INFO.email}
            </div>
          </div>

          {/* Verified App Icon Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PERSONAL_INFO.vercel}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-th-text hover:bg-th-accent hover:text-th-accent-fg hover:border-th-accent transition-colors shadow-clean-sm"
              title="Vercel Deployments"
              aria-label="Vercel"
            >
              <VercelIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-th-text hover:bg-th-accent hover:text-th-accent-fg hover:border-th-accent transition-colors shadow-clean-sm"
              title="GitHub"
              aria-label="GitHub"
            >
              <GitHubAppIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] transition-colors shadow-clean-sm"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <LinkedInAppIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-colors shadow-clean-sm"
              title="Facebook Page"
              aria-label="Facebook"
            >
              <FacebookAppIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-[#25D366] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-colors shadow-clean-sm"
              title="WhatsApp"
              aria-label="WhatsApp"
            >
              <WhatsAppAppIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-th-accent-soft hover:bg-th-accent hover:text-th-accent-fg hover:border-th-accent transition-colors shadow-clean-sm"
              title="Email"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg transition-colors ml-2 shadow-violet-glow"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-th-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-th-subtle font-normal">
          <div>
            &copy; {new Date().getFullYear()} Rabia Siddique. All Rights Reserved.
          </div>
          <div>
            Custom Web Development &bull; Meta Ads &bull; Creative Production
          </div>
        </div>
      </div>
    </footer>
  );
};
