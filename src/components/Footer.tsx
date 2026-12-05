import React from 'react';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ProtectedAvatar } from './ProtectedAvatar';
import { WhatsAppAppIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-th-border bg-th-section/90 pt-14 pb-20 sm:pb-14 px-4 sm:px-6 lg:px-8 relative z-10 transition-colors duration-300 print:hidden">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Personal Brand */}
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-th-accent to-th-secondary p-[1.5px]">
                <ProtectedAvatar className="w-full h-full rounded-full" />
              </div>
              <span className="font-medium text-base text-th-text">
                Muhammad Adeel <span className="font-editorial text-lg text-th-accent-soft">Iqbal</span>
              </span>
            </div>
            <p className="text-xs text-th-muted leading-relaxed font-normal">
              Finance Assistant at Mari Energies Limited. &bull; BBA Hon&apos;s (Finance) &bull; SAP S/4HANA, QuickBooks Desktop, EccountBook ERP &amp; Orbit ERP.
            </p>
            <div className="text-xs text-th-muted pt-1">
              {PERSONAL_INFO.phone} &bull; {PERSONAL_INFO.email} &bull; {PERSONAL_INFO.shortLocation}
            </div>
          </div>

          {/* Direct Contact Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PERSONAL_INFO.phoneHref}
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-th-text hover:bg-th-accent hover:text-th-accent-fg hover:border-th-accent transition-colors shadow-clean-sm"
              title="Phone"
              aria-label="Phone"
            >
              <Phone className="w-4 h-4" />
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
            &copy; {new Date().getFullYear()} Muhammad Adeel Iqbal. All Rights Reserved.
          </div>
          <div>
            {PERSONAL_INFO.location}
          </div>
        </div>
      </div>
    </footer>
  );
};
