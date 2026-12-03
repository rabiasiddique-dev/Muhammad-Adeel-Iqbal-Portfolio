import React, { useState, useEffect } from 'react';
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
  ArrowRight,
  Calendar
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  VercelIcon,
  GitHubAppIcon,
  LinkedInAppIcon,
  FacebookAppIcon,
  WhatsAppAppIcon
} from './SocialIcons';

interface ContactSectionProps {
  initialService?: string;
  initialBudget?: string;
  confettiColors?: string[];
}

const DISCOVERY_SLOTS = [
  'Flexible / Any Time',
  'Morning (10 AM – 1 PM PKT)',
  'Afternoon (2 PM – 6 PM PKT)',
  'Evening / UK-EU (7 PM – 10 PM PKT)',
  'Late / US Overlap (10 PM – 12 AM PKT)',
];

const PREFERRED_DAYS = ['Within 24 Hours', 'This Week', 'Next Week'];

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService,
  initialBudget,
  confettiColors = ['#8B5CF6', '#06B6D4', '#10B981', '#F472B6'],
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: initialService || 'Full-Stack Custom Web Development',
    budget: initialBudget || '$500 - $1,500',
    callSlot: DISCOVERY_SLOTS[0],
    preferredDay: PREFERRED_DAYS[0],
    message: '',
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: initialService || prev.service,
      budget: initialBudget || prev.budget,
    }));
  }, [initialService, initialBudget]);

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
      particleCount: 75,
      spread: 70,
      origin: { y: 0.65 },
      colors: confettiColors,
    });

    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hi Rabia! I'd like to discuss a project.`,
      formData.name ? `Name: ${formData.name}` : '',
      formData.email ? `Email: ${formData.email}` : '',
      `Service: ${formData.service}`,
      `Budget: ${formData.budget}`,
      `Preferred Call: ${formData.preferredDay} • ${formData.callSlot}`,
      formData.message ? `Brief: ${formData.message}` : '',
    ].filter(Boolean);
    return `${PERSONAL_INFO.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
          <Mail className="w-3.5 h-3.5 text-th-secondary" />
          <span>Get in Touch</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em]">
          Let’s craft something{' '}
          <span className="font-editorial text-[1.06em] text-gradient-clear">
            remarkable together.
          </span>
        </h2>
        <p className="text-th-muted text-sm sm:text-base font-normal">
          Looking for custom web development, Meta Ads growth, social page management, or Canva &amp; CapCut creative work? Connect directly with Rabia Siddique.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="clean-card rounded-3xl p-6 sm:p-8 space-y-5 overflow-hidden">
            {/* Studio Visual Cover Banner */}
            <div className="relative h-28 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-2 overflow-hidden border-b border-th-border">
              <img
                src="/images/studio/creative-studio.jpg"
                alt="Rabia Siddique Creative & Engineering Studio"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
              <div className="absolute bottom-3 left-6 right-6 flex items-center justify-between text-[11px] text-white font-medium">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Available Worldwide
                </span>
                <span className="text-white/85">PKT (UTC +5)</span>
              </div>
            </div>

            {/* Personal Contact Header with Photo */}
            <div className="flex items-center gap-4 pb-5 border-b border-th-border">
              <img
                src={PERSONAL_INFO.avatar}
                alt={PERSONAL_INFO.name}
                className="w-14 h-14 rounded-2xl object-cover object-[50%_18%] border border-th-accent/40 shadow-clean-sm shrink-0"
              />
              <div>
                <h3 className="font-display text-xl text-th-text tracking-tight">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-xs text-th-muted font-normal mt-0.5">
                  Direct &amp; Prompt Communication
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
                    WhatsApp Chat
                  </div>
                  <div className="text-xs text-th-muted font-normal">
                    {PERSONAL_INFO.phone} &bull; Fast reply
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-th-positive shrink-0" />
            </a>

            {/* Direct Phone Call Card */}
            <div className="p-4 rounded-2xl bg-th-inset border border-th-border flex items-center justify-between gap-2">
              <a
                href="tel:+923279605058"
                className="flex items-center gap-3.5 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-full bg-th-surface border border-th-border flex items-center justify-center text-th-accent-soft shadow-clean-sm shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-th-muted font-normal">
                    Contact / Phone Number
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
                    Gmail Address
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
              >
                {copiedEmail ? <Check className="w-4 h-4 text-th-positive" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social & Developer Profiles */}
            <div className="pt-3 border-t border-th-border space-y-2.5">
              <div className="text-xs text-th-muted font-medium">
                Verified Profiles &amp; Pages
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={PERSONAL_INFO.vercel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-th-inset hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border transition-colors text-xs font-medium"
                >
                  <VercelIcon className="w-4 h-4 shrink-0" />
                  <span>Vercel Projects</span>
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-th-inset hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border transition-colors text-xs font-medium"
                >
                  <GitHubAppIcon className="w-4 h-4 shrink-0" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-th-inset hover:bg-[#0A66C2] text-th-text hover:text-white border border-th-border hover:border-[#0A66C2] transition-colors text-xs font-medium"
                >
                  <LinkedInAppIcon className="w-4 h-4 text-[#0A66C2] shrink-0" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-th-inset hover:bg-[#1877F2] text-th-text hover:text-white border border-th-border hover:border-[#1877F2] transition-colors text-xs font-medium"
                >
                  <FacebookAppIcon className="w-4 h-4 text-[#1877F2] shrink-0" />
                  <span>Facebook Page</span>
                </a>
              </div>
            </div>

            {/* Availability Meta */}
            <div className="space-y-2.5 pt-3 border-t border-th-border text-xs text-th-muted font-normal">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-th-accent-soft shrink-0" />
                <span className="text-th-text font-medium">{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-th-secondary shrink-0" />
                <span>{PERSONAL_INFO.timezone} &bull; Flexible Global Overlap</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Discovery Call + Proposal Form */}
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
                  Inquiry received
                </h3>
                <p className="text-th-muted text-sm max-w-md mx-auto font-normal">
                  Thank you, <span className="text-th-text font-medium">{formData.name}</span>. Rabia Siddique will review your brief ({formData.preferredDay} &bull; {formData.callSlot}) and reply within 24 hours.
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <WhatsAppAppIcon className="w-4 h-4" />
                    <span>Also Send on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        service: 'Full-Stack Custom Web Development',
                        budget: '$500 - $1,500',
                        callSlot: DISCOVERY_SLOTS[0],
                        preferredDay: PREFERRED_DAYS[0],
                        message: '',
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-th-inset border border-th-border text-xs font-medium text-th-text hover:bg-th-elevated"
                  >
                    Send Another Inquiry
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
                      placeholder="e.g. Sarah Al-Mansoor"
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
                      placeholder="sarah@brand.com"
                      className="w-full px-4 py-3 rounded-2xl bg-th-inset border border-th-border text-sm text-th-text placeholder-th-subtle focus:outline-none focus:border-th-accent transition-colors font-normal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-th-text/85">
                      Primary Service Needed
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-th-inset border border-th-border text-sm text-th-text focus:outline-none focus:border-th-accent transition-colors font-normal"
                    >
                      <option value="Full-Stack Custom Web Development">Full-Stack Custom Web Development</option>
                      <option value="Meta Ads & Growth Marketing">Meta Ads &amp; Paid Growth Marketing</option>
                      <option value="Social Media Page & Client Management">Social Media Page &amp; Client Management</option>
                      <option value="Creative Visuals & Video Content (Canva / CapCut)">Creative Visuals &amp; Video Content (Canva / CapCut)</option>
                      <option value="All-in-One Web + Growth Package">All-in-One Web + Growth Package</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-th-text/85">
                      Estimated Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-th-inset border border-th-border text-sm text-th-text focus:outline-none focus:border-th-accent transition-colors font-normal"
                    >
                      <option value="< $500">&lt; $500</option>
                      <option value="$500 - $1,500">$500 - $1,500</option>
                      <option value="$1,500 - $3,000">$1,500 - $3,000</option>
                      <option value="$3,000+">$3,000+ (Full Retainer)</option>
                    </select>
                  </div>
                </div>

                {/* 15-Min Discovery Call Slot Picker */}
                <div className="p-4 rounded-2xl bg-th-inset/70 border border-th-border space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-th-text flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-th-secondary" />
                      15-Min Discovery Call Window
                    </span>
                    <div className="flex items-center gap-1">
                      {PREFERRED_DAYS.map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setFormData({ ...formData, preferredDay: day })}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-medium border transition-colors ${
                            formData.preferredDay === day
                              ? 'bg-th-accent text-th-accent-fg border-th-accent'
                              : 'bg-th-surface border-th-border text-th-muted hover:text-th-text'
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  <select
                    value={formData.callSlot}
                    onChange={(e) => setFormData({ ...formData, callSlot: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-th-surface border border-th-border text-xs text-th-text focus:outline-none focus:border-th-accent"
                  >
                    {DISCOVERY_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-th-text/85">
                    Project Brief &amp; Goals *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share a quick overview of your product, brand goals, or timeline..."
                    className="w-full px-4 py-3 rounded-2xl bg-th-inset border border-th-border text-sm text-th-text placeholder-th-subtle focus:outline-none focus:border-th-accent transition-colors font-normal"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg font-medium text-sm flex items-center justify-center gap-2 transition-colors shadow-violet-glow"
                  >
                    <span>Send Project Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-full bg-emerald-500/15 hover:bg-[#25D366] text-th-positive hover:text-white border border-emerald-500/40 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                    title="Send this pre-filled brief directly via WhatsApp"
                  >
                    <WhatsAppAppIcon className="w-4 h-4" />
                    <span>Send Brief on WhatsApp</span>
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
