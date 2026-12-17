import React from 'react';
import { ArrowRight, Layers, Users, Clock, CheckCircle2 } from 'lucide-react';

interface IntroScreenProps {
  onStart: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
  return (
    <div className="w-full space-y-6 animate-fadeIn py-2">
      {/* Primary Intro Card matching user screenshot design */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm space-y-8">
        {/* Header Tag & Title */}
        <div className="space-y-3">
          <span className="block text-xs font-extrabold text-[#8BC53F] uppercase tracking-widest">
            DECISION HELP TOOL
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1B3A6B] tracking-tight leading-tight">
            Find the right biomass-to-biochar process — in about 2 minutes.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl pt-1">
            Answer three short questions about your feedstock and volume. We&apos;ll recommend a suitable process, show what post-treatment can and can&apos;t improve, and give you links to explore further.
          </p>
        </div>

        {/* 3 Info Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1 */}
          <div className="bg-[#f0f6ff]/80 rounded-2xl p-5 border border-slate-200/60 space-y-2">
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              WHAT IT DOES
            </span>
            <p className="text-sm font-medium text-slate-800 leading-snug">
              Guides you to a recommended biomass-to-biochar process based on your inputs.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#f0f6ff]/80 rounded-2xl p-5 border border-slate-200/60 space-y-2">
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              WHO IT&apos;S FOR
            </span>
            <p className="text-sm font-medium text-slate-800 leading-snug">
              Foresters, farmers, waste managers, and biochar producers evaluating options.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#f0f6ff]/80 rounded-2xl p-5 border border-slate-200/60 space-y-2">
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              HOW LONG
            </span>
            <p className="text-sm font-medium text-slate-800 leading-snug">
              Around 2 minutes. You can go back and change any answer at any time.
            </p>
          </div>
        </div>

        {/* Start CTA Button & Privacy note */}
        <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={onStart}
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-base font-bold text-[#1B3A6B] bg-[#8BC53F] hover:bg-[#7db632] transition-all shadow-sm transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8BC53F]"
            aria-label="Start the decision tool"
          >
            <span>Start the tool</span>
            <ArrowRight className="w-5 h-5 ml-2 stroke-[2.5]" />
          </button>
          <span className="text-xs text-slate-500 font-medium">
            No data leaves your browser.
          </span>
        </div>
      </div>

      {/* Additional Framework Context Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center space-x-2.5 text-[#1B3A6B]">
            <div className="p-2 rounded-xl bg-slate-100 text-[#1B3A6B]">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold">Standardized Decision Path</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Evaluates organic feedstock against EU Interreg Cascade and THREE C sustainability standards to classify continuous pyrolysis feasibility and parameter improvement post-treatment.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center space-x-2.5 text-[#1B3A6B]">
            <div className="p-2 rounded-xl bg-slate-100 text-[#1B3A6B]">
              <CheckCircle2 className="w-5 h-5 text-[#8BC53F]" />
            </div>
            <h3 className="text-base font-bold">Biochar Quality Parameters</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Covers 7 primary quality metrics including Carbon content (%C), Heavy Metals, PAH contaminants, Specific Surface Area (SSA), and Nutrient Enrichment.
          </p>
        </div>
      </div>
    </div>
  );
};

