import React, { useState } from 'react';
import { TrendingUp, Calculator, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface RoiCalculatorProps {
  onBookCall: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onBookCall }) => {
  const [budget, setBudget] = useState<number>(1500);

  const projectedRevenue = Math.round(budget * 4.6);
  const estimatedImpressions = Math.round(budget * 115);
  const estimatedPurchases = Math.round(projectedRevenue / 55);

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="clean-card rounded-[2rem] p-6 sm:p-12 relative overflow-hidden">
        <img
          src="/images/studio/hero-bg-abstract.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.14] dark:opacity-[0.07] pointer-events-none select-none"
        />
        <div className="space-y-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-th-border pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-th-positive text-xs font-medium">
                <Calculator className="w-3.5 h-3.5" />
                <span>Meta Ads Growth Estimator</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl text-th-text tracking-tight">
                Project your campaign{' '}
                <span className="font-editorial text-[1.06em] text-gradient-emerald">
                  return on ad spend.
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-th-muted font-normal">
                Move the slider to preview estimated monthly revenue based on a 4.6x average ROAS campaign benchmark.
              </p>
            </div>

            <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-th-inset border border-th-border text-xs shrink-0">
              <TrendingUp className="w-4 h-4 text-th-positive" />
              <span className="text-th-muted font-normal">Historical Benchmark:</span>
              <span className="text-th-positive font-medium">4.6x ROAS</span>
            </div>
          </div>

          {/* Slider & Projection Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-th-muted font-medium">
                    Monthly Ad Budget (USD)
                  </span>
                  <span className="font-display text-3xl sm:text-4xl text-th-text tracking-tight">
                    ${budget.toLocaleString()}
                  </span>
                </div>

                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="250"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full clean-slider"
                />

                <div className="flex justify-between text-[11px] text-th-subtle font-normal pt-1">
                  <span>$500 Launch</span>
                  <span>$5,000 Growth</span>
                  <span>$10,000+ Scale</span>
                </div>
              </div>

              <div className="space-y-2.5 p-5 rounded-2xl bg-th-inset border border-th-border text-xs text-th-muted">
                <div className="font-medium text-th-text flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-th-accent-soft" />
                  <span>Included Campaign Architecture</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-normal">
                  <div>&bull; Meta Pixel &amp; Conversions API</div>
                  <div>&bull; CapCut Scroll-Stopping Hooks</div>
                  <div>&bull; Lookalike &amp; Retargeting Funnels</div>
                  <div>&bull; Canva Ad Creative Variations</div>
                </div>
              </div>
            </div>

            {/* Theme-Aware Projection Card */}
            <div className="lg:col-span-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-th-accent/15 via-th-surface to-th-secondary/10 border border-th-accent/40 space-y-5 shadow-clean-lg">
                <div className="text-xs text-th-secondary font-medium">
                  Estimated Monthly Return
                </div>

                <div className="space-y-1">
                  <div className="font-display text-4xl sm:text-5xl text-th-text tracking-tight">
                    ${projectedRevenue.toLocaleString()}
                  </div>
                  <div className="text-xs text-th-muted font-normal">
                    Projected Gross Revenue{' '}
                    <span className="text-th-positive font-medium">
                      (+${(projectedRevenue - budget).toLocaleString()} net lift)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-th-border text-xs">
                  <div className="p-3.5 rounded-2xl bg-th-inset border border-th-border">
                    <div className="text-th-muted text-[11px] font-normal">Estimated Reach</div>
                    <div className="font-display text-xl text-th-text mt-0.5">
                      ~{estimatedImpressions.toLocaleString()}+
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-th-inset border border-th-border">
                    <div className="text-th-muted text-[11px] font-normal">Projected Conversions</div>
                    <div className="font-display text-xl text-th-text mt-0.5">
                      ~{estimatedPurchases.toLocaleString()} orders
                    </div>
                  </div>
                </div>

                <button
                  onClick={onBookCall}
                  className="w-full py-3.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-violet-glow"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Build This Strategy For Your Brand</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
