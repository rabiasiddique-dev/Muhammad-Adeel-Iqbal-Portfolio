import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ProtectedAvatar } from './ProtectedAvatar';
import { WhatsAppAppIcon } from './SocialIcons';

interface ContactSectionProps {
  confettiColors?: string[];
}

const INQUIRY_TOPICS = [
  'Accounting & Finance Opportunity',
  'Bookkeeping / ERP Operations',
  'Interview Invitation',
  'General Inquiry',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  confettiColors = ['#8B5CF6', '#06B6D4', '#10B981', '#F472B6'],
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: INQUIRY_TOPICS[0],
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.65 },
      colors: confettiColors,
    });

    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Assalam-o-Alaikum Adeel, I'd like to connect regarding: ${formData.topic}.`,
      formData.name ? `Name: ${formData.name}` : '',
      formData.email ? `Email: ${formData.email}` : '',
      formData.message ? `Message: ${formData.message}` : '',
    ].filter(Boolean);
    return `${PERSONAL_INFO.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const buildMailtoUrl = () => {
    const subject = `${formData.topic} — ${formData.name || 'Website Inquiry'}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
          <Mail className="w-3.5 h-3.5 text-th-secondary" />
          <span>Contact Information</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em]">
          Let’s connect for{' '}
          <span className="font-editorial text-[1.06em] text-gradient-clear">
            accounting &amp; finance roles.
          </span>
        </h2>
        <p className="text-th-muted text-sm sm:text-base font-normal">
          Reach out directly to {PERSONAL_INFO.name} via phone, email, or WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div className="clean-card rounded-3xl p-6 sm:p-8 space-y-5 overflow-hidden">
            {/* Visual Header Cover Banner */}
            <div className="relative h-32 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-2 overflow-hidden border-b border-th-border">
              <img
                src={PERSONAL_INFO.officeBg}
                alt="Corporate Finance Office"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
              <div className="absolute bottom-3 left-6 right-6 flex items-center justify-between text-[11px] text-white font-medium">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {PERSONAL_INFO.shortLocation}
                </span>
                <span className="text-white/90">{PERSONAL_INFO.timezone}</span>
              </div>
            </div>

            {/* Personal Contact Header */}
            <div className="flex items-center gap-4 pb-5 border-b border-th-border">
              <ProtectedAvatar className="w-14 h-14 rounded-2xl border border-th-accent/40 shadow-clean-sm shrink-0 text-xl" />
              <div>
                <h3 className="font-display text-xl text-th-text tracking-tight">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-xs text-th-muted font-normal mt-0.5">
                  {PERSONAL_INFO.currentRole} &bull; {PERSONAL_INFO.shortLocation}
                </p>
              </div>
            </div>

            {/* WhatsApp Card */}
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all duration-200 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-clean-sm shrink-0">
                  <WhatsAppAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-th-text group-hover:text-th-positive transition-colors">
                    WhatsApp Message
                  </div>
                  <div className="text-xs text-th-muted font-normal">
                    {PERSONAL_INFO.phone}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-th-positive shrink-0" />
            </a>

            {/* Direct Phone Call Card */}
            <div className="p-4 rounded-2xl bg-th-inset border border-th-border flex items-center justify-between gap-2">
              <a
                href={PERSONAL_INFO.phoneHref}
                className="flex items-center gap-3.5 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-full bg-th-surface border border-th-border flex items-center justify-center text-th-accent-soft shadow-clean-sm shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-th-muted font-normal">
                    Phone Number
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-th-text group-hover:text-th-accent-soft transition-colors">
                    {PERSONAL_INFO.phone}
                  </div>
                </div>
              </a>
              <button
                onClick={handleCopyPhone}
                className="p-2.5 rounded-full bg-th-surface hover:bg-th-elevated border border-th-border text-th-muted transition-colors shadow-clean-sm shrink-0"
                title="Copy phone number"
                aria-label="Copy phone number"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-th-positive" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Email Copy Card */}
            <div className="p-4 rounded-2xl bg-th-inset border border-th-border flex items-center justify-between gap-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-3.5 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-full bg-th-surface border border-th-border flex items-center justify-center text-th-secondary shadow-clean-sm shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-th-muted font-normal">
                    Email Address
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-th-text truncate group-hover:text-th-secondary transition-colors">
                    {PERSONAL_INFO.email}
                  </div>
                </div>
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-full bg-th-surface hover:bg-th-elevated border border-th-border text-th-muted transition-colors shadow-clean-sm shrink-0"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-th-positive" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location Meta */}
            <div className="space-y-2.5 pt-3 border-t border-th-border text-xs text-th-muted font-normal">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-th-accent-soft shrink-0" />
                <span className="text-th-text font-medium">{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-th-secondary shrink-0" />
                <span>{PERSONAL_INFO.timezone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Direct Message Form */}
        <div className="lg:col-span-7">
          <div className="clean-card rounded-3xl p-6 sm:p-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-th-positive flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl text-th-text">
                  Message ready to send
                </h3>
                <p className="text-th-muted text-sm max-w-md mx-auto font-normal">
                  Thank you, <span className="text-th-text font-medium">{formData.name}</span>. You can send your inquiry directly to {PERSONAL_INFO.name} via Email or WhatsApp below.
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildMailtoUrl()}
                    className="px-6 py-2.5 rounded-full bg-th-accent text-th-accent-fg text-xs font-medium flex items-center gap-2 hover:bg-th-accent-hover transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email App</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <WhatsAppAppIcon className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        topic: INQUIRY_TOPICS[0],
                        message: '',
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-th-inset border border-th-border text-xs font-medium text-th-text hover:bg-th-elevated"
                  >
                    Reset Form
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-th-text/85">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-2xl bg-th-inset border border-th-border text-sm text-th-text placeholder-th-subtle focus:outline-none focus:border-th-accent transition-colors font-normal"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-th-text/85">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-2xl bg-th-inset border border-th-border text-sm text-th-text placeholder-th-subtle focus:outline-none focus:border-th-accent transition-colors font-normal"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-th-text/85">
                    Subject / Inquiry Type
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-th-inset border border-th-border text-sm text-th-text focus:outline-none focus:border-th-accent transition-colors font-normal"
                  >
                    {INQUIRY_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-th-text/85">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message or role details..."
                    className="w-full px-4 py-3 rounded-2xl bg-th-inset border border-th-border text-sm text-th-text placeholder-th-subtle focus:outline-none focus:border-th-accent transition-colors font-normal"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg font-medium text-sm flex items-center justify-center gap-2 transition-colors shadow-violet-glow"
                  >
                    <span>Prepare Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-full bg-emerald-500/15 hover:bg-[#25D366] text-th-positive hover:text-white border border-emerald-500/40 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                    title="Send directly via WhatsApp"
                  >
                    <WhatsAppAppIcon className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
