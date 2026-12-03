import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, RotateCcw } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData';

interface InteractiveTerminalProps {
  onContactClick: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ onContactClick }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-th-muted font-normal">
          <p className="text-th-accent-soft font-medium">
            ⚡ Welcome to Rabia Siddique’s Dev &amp; Growth Interactive Console!
          </p>
          <p className="text-th-muted">
            Type <span className="text-th-secondary font-mono font-medium">help</span> to view available commands, or click any quick-run chip below.
          </p>
        </div>
      ),
    },
  ]);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    let output: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
        output = (
          <div className="space-y-1 text-th-muted">
            <p className="text-th-secondary font-medium">Available commands:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 font-mono text-xs pt-1">
              <div><span className="text-th-accent-soft font-medium">skills</span> - Tech &amp; growth stack</div>
              <div><span className="text-th-accent-soft font-medium">projects</span> - Live builds ({PROJECTS_DATA.length})</div>
              <div><span className="text-th-accent-soft font-medium">experience</span> - 1.5+ yrs record</div>
              <div><span className="text-th-accent-soft font-medium">services</span> - Core offerings</div>
              <div><span className="text-th-accent-soft font-medium">packages</span> - Pricing tiers</div>
              <div><span className="text-th-accent-soft font-medium">hire</span> - Open inquiry form</div>
              <div><span className="text-th-accent-soft font-medium">contact</span> - Direct links</div>
              <div><span className="text-th-accent-soft font-medium">clear</span> - Clear console</div>
            </div>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-2 text-xs">
            <div>
              <span className="text-th-accent-soft font-medium font-mono">[Custom Full-Stack]:</span>
              <p className="text-th-muted">React, Next.js, Node.js, Express, TypeScript, Tailwind CSS, MongoDB, PostgreSQL, REST APIs, Git.</p>
            </div>
            <div>
              <span className="text-th-secondary font-medium font-mono">[Meta Ads &amp; Growth]:</span>
              <p className="text-th-muted">Meta Ads Manager, Conversions API (CAPI), Lookalike Audiences, ROAS Scaling, Page Management, DM Funnels.</p>
            </div>
            <div>
              <span className="text-th-positive font-medium font-mono">[Canva &amp; CapCut Suite]:</span>
              <p className="text-th-muted">Canva Brand Kits, CapCut Pro High-Retention Reels, Dynamic Typography, Sound Design, Client Handling.</p>
            </div>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-1.5 text-xs text-th-muted">
            <p className="text-th-secondary font-medium">Featured Live Deployments ({PROJECTS_DATA.length} total):</p>
            {PROJECTS_DATA.slice(0, 5).map((p) => (
              <p key={p.id}>
                • <span className="text-th-text font-medium">{p.title}</span> — <span>{p.metrics}</span>
              </p>
            ))}
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-1 text-th-muted text-xs">
            <p className="text-th-secondary font-medium">1.5+ Years of Custom Development &amp; Digital Growth</p>
            <p>• Engineered custom, production-ready web apps from scratch with sub-second response times.</p>
            <p>• Scaled profitable Meta Ads campaigns with a consistent 4.6x average ROAS ($40K+ managed).</p>
            <p>• Direct client management, agile sprints, and 99% client retention rate.</p>
          </div>
        );
        break;

      case 'services':
        output = (
          <div className="space-y-1 text-th-muted text-xs">
            <p className="text-th-positive font-medium">Core Service Pillars:</p>
            <p>1. Full-Stack Custom Web Apps (Next.js / React / Node)</p>
            <p>2. Meta Ads Management &amp; ROAS Funnels</p>
            <p>3. Social Media Management &amp; Client Communication</p>
            <p>4. Canva Branding &amp; CapCut High-Retention Video Production</p>
          </div>
        );
        break;

      case 'packages':
        output = (
          <div className="space-y-1 text-th-muted text-xs">
            <p className="text-th-accent-soft font-medium">Engagement Packages:</p>
            <p>• Launch &amp; Custom Web MVP — <span className="text-th-secondary font-medium">$450+ / project</span></p>
            <p>• Meta Ads &amp; Creative Growth — <span className="text-th-secondary font-medium">$650 / month</span> (Most Popular)</p>
            <p>• 360° Full-Stack + Growth Partner — <span className="text-th-secondary font-medium">$1,500+ / milestone or retainer</span></p>
          </div>
        );
        break;

      case 'hire':
        onContactClick();
        output = (
          <div className="text-th-positive font-mono font-medium text-xs">
            🚀 Scrolling to project proposal form now...
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs text-th-muted font-mono">
            <p>Email: <span className="text-th-secondary font-medium">{PERSONAL_INFO.email}</span></p>
            <p>WhatsApp: <a href={PERSONAL_INFO.whatsapp} target="_blank" rel="noreferrer" className="text-th-positive underline font-medium">Open Chat ({PERSONAL_INFO.phone})</a></p>
            <p>Location: <span className="text-th-text font-medium">{PERSONAL_INFO.location}</span></p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        output = (
          <p className="text-rose-500 font-mono text-xs">
            Command not recognized: "{trimmed}". Type <span className="text-th-secondary font-medium">help</span> to see available commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
  };

  const presetChips = ['skills', 'projects', 'packages', 'experience', 'hire', 'contact', 'clear'];

  return (
    <section id="terminal" className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-2.5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
          <TerminalIcon className="w-3.5 h-3.5 text-th-secondary" />
          <span>Interactive Studio CLI</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl text-th-text tracking-tight">
          Explore skills &amp; stack{' '}
          <span className="font-editorial text-[1.06em] text-gradient-clear">
            via terminal.
          </span>
        </h2>
      </div>

      <div className="clean-card rounded-3xl overflow-hidden">
        {/* Terminal Header */}
        <div className="px-5 py-3.5 bg-th-inset border-b border-th-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
            <span className="text-xs font-mono text-th-muted ml-2">
              zsh — rabia@studio:~
            </span>
          </div>

          <button
            onClick={() => handleCommand('clear')}
            className="text-th-muted hover:text-th-text p-1 rounded transition-colors text-xs flex items-center gap-1 font-mono"
            title="Reset terminal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>

        {/* Terminal Content Screen */}
        <div
          ref={containerRef}
          className="p-6 font-mono text-xs sm:text-sm min-h-[240px] max-h-[340px] overflow-y-auto space-y-4 bg-th-surface"
        >
          {history.map((item, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center gap-2 text-th-muted">
                <span className="text-th-accent-soft">&gt;</span>
                <span className="text-th-text font-medium">{item.command}</span>
              </div>
              <div className="pl-4 text-th-muted">{item.output}</div>
            </div>
          ))}
        </div>

        {/* Preset Command Chips */}
        <div className="px-6 py-2.5 bg-th-inset/80 border-t border-th-border flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-th-muted">Quick run:</span>
          {presetChips.map((chip) => (
            <button
              key={chip}
              onClick={() => handleCommand(chip)}
              className="px-2.5 py-1 rounded-md bg-th-accent/10 border border-th-accent/30 text-[11px] font-mono text-th-accent-soft hover:bg-th-accent hover:text-th-accent-fg transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="px-6 py-3.5 bg-th-inset border-t border-th-border flex items-center gap-3"
        >
          <span className="text-th-secondary font-mono font-bold">&gt;</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (e.g. skills, projects, packages, hire)..."
            className="flex-1 bg-transparent border-none text-th-text placeholder-th-subtle font-mono text-xs sm:text-sm focus:outline-none"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-th-accent/15 hover:bg-th-accent text-th-accent-soft hover:text-th-accent-fg transition-colors"
            title="Execute command"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
};
