import React from 'react';
import { DecisionAnswers } from '../types';
import {
  ExternalLink,
  Mail,
  CheckCircle2,
  Sparkles,
  FileText,
  Flame,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Waves,
  Layers,
} from 'lucide-react';

interface NonLigneousResultViewProps {
  answers: DecisionAnswers;
  onJumpToQuestion: (qId: 'q1_residue' | 'q2_ligneous' | 'q3_volume') => void;
  onOpenContact: () => void;
}

export const NonLigneousResultView: React.FC<NonLigneousResultViewProps> = ({
  answers,
  onJumpToQuestion,
  onOpenContact,
}) => {
  return (
    <div className="w-full space-y-6 animate-fadeIn py-2">
      {/* Printable Report Container */}
      <div
        id="printable-report"
        className="bg-white rounded-2xl border-2 border-[#1B3A6B] p-6 sm:p-8 md:p-10 shadow-xl space-y-6 print:p-0 print:border-0 print:shadow-none"
      >
        {/* Header Badge & Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#1B3A6B] bg-[#8BC53F]/20 px-3 py-1 rounded-full border border-[#8BC53F]/40">
              <Sparkles className="w-3.5 h-3.5 text-[#1B3A6B]" />
              <span>EU Interreg Cascade Assessment</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Biomass Assessment Result
            </h2>
            <p className="text-xs text-slate-500">
              Generated on {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} • Cascade Assessment ID: #CAS-NL-{Math.floor(100000 + Math.random() * 900000)}
            </p>
          </div>
        </div>

        {/* Assessment Answers Recap (Clean 2-box summary) */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#1B3A6B]" />
            Your Feedstock Answers
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Question 1: Residue Origin</span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                  {answers.q1_residue === 'yes' ? 'Yes (Residue)' : 'No (Non-Residue)'}
                </span>
              </div>
              <button
                onClick={() => onJumpToQuestion('q1_residue')}
                className="text-[11px] text-[#1B3A6B] hover:underline font-semibold print:hidden cursor-pointer"
              >
                Edit
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Question 2: Ligneous Structure</span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                  No (Non-Ligneous)
                </span>
              </div>
              <button
                onClick={() => onJumpToQuestion('q2_ligneous')}
                className="text-[11px] text-[#1B3A6B] hover:underline font-semibold print:hidden cursor-pointer"
              >
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* CORE MESSAGE BANNER - Pure Brand Navy Blue & Cascade Green */}
        <div className="bg-gradient-to-br from-[#1B3A6B] via-[#0F2547] to-[#0A1A33] text-white rounded-2xl p-6 sm:p-7 shadow-md space-y-2 border border-[#8BC53F]/30">
          <div className="inline-flex items-center space-x-1.5 text-xs text-[#8BC53F] font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4 text-[#8BC53F]" />
            <span>Drying &amp; Conditioning Guidance</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
            For pyrolysis, this biomass must be dry — pelletizing is recommended
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
            Moisture is the primary constraint for non-ligneous biomass. When properly dried and pressed into pellets (e.g., dry grass pellets, knotweed pellets, or reed pellets), it produces good pyrolysis results. Specialized wet pre-treatment such as IFBB is usually not necessary unless aiming for high-quality, low-ash biochar.
          </p>
        </div>

        {/* PROCESSING & PRE-TREATMENT OPTIONS */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#1B3A6B]" />
            Recommended Processing &amp; Optional Pre-Treatment
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Option 1: Drying & Pelletizing (and Slurry separation if wet) */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B3A6B] transition-colors flex flex-col justify-between space-y-2.5">
              <div className="space-y-2">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#8BC53F]/20 text-[#1B3A6B] flex items-center justify-center font-bold">
                    <Flame className="w-4 h-4 text-[#1B3A6B]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#1B3A6B] block">
                      Primary Route
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      Drying &amp; Pellet Processing (Plus Slurry Separation)
                    </h4>
                  </div>
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5 pl-1">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                    <span><strong>Dry &amp; Pelletize:</strong> Dry grass pellets, dry knotweed pellets, and dry reed pellets give good pyrolysis results.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                    <span><strong>Slurry Streams:</strong> For liquid slurries or digestate, use mechanical solid-liquid separation (screw press / centrifuge), route liquid to biogas, and dry the solid fiber fraction for conversion.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Option 2: IFBB (Optional for high quality / low ash) */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1B3A6B] transition-colors flex flex-col justify-between space-y-2.5">
              <div className="space-y-2">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#1B3A6B]/10 text-[#1B3A6B] flex items-center justify-center font-bold">
                    <Waves className="w-4 h-4 text-[#1B3A6B]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-500 block">
                      Optional — High Quality / Low Ash
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      Pre-treatment of Grass Biomass with IFBB
                    </h4>
                  </div>
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5 pl-1">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                    <span><strong>When to use:</strong> Usually not necessary — only needed if you specifically want very high quality, low-ash biochar from wet or mineral-rich grass.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8BC53F] shrink-0 mt-0.5" />
                    <span><strong>How it works:</strong> Warm-water conditioning (~40°C) and pressing washes out corrosive minerals and ash, yielding a clean press-cake.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* EXHIBITION & REFERENCE LINKS */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-[#1B3A6B]" />
            Exhibition &amp; Reference Links
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Uni Kassel link */}
            <a
              href="https://www.uni-kassel.de/fb11agrar/en/sections/grassland-science-and-renewable-plant-resources/research/projects/ifbb"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200 hover:border-[#1B3A6B] transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase text-[#1B3A6B] flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-[#1B3A6B]" />
                  University of Kassel
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#1B3A6B] transition-colors">
                  IFBB Research &amp; Technology
                </h4>
                <p className="text-[11px] text-slate-500">
                  Department of Grassland Science &amp; Renewable Plant Resources
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#1B3A6B] shrink-0 ml-3 transition-colors" />
            </a>

            {/* Biochar Course link */}
            <a
              href="https://www.three-c.eu"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200 hover:border-[#1B3A6B] transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase text-[#1B3A6B] flex items-center gap-1">
                  <GraduationCap className="w-3 h-3 text-[#1B3A6B]" />
                  Biochar Course &amp; Exhibition
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#1B3A6B] transition-colors">
                  Cascade / THREE C Biochar Course
                </h4>
                <p className="text-[11px] text-slate-500">
                  EU Interreg circular economy modules and case studies
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#1B3A6B] shrink-0 ml-3 transition-colors" />
            </a>
          </div>
        </div>

        {/* Contact Action */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
          <p className="text-xs text-slate-500">
            Need advice on pre-treatment equipment sizing or local testing?
          </p>
          <button
            onClick={onOpenContact}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-[#1B3A6B] hover:bg-[#0F2547] text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
          >
            <Mail className="w-3.5 h-3.5 text-[#8BC53F]" />
            <span>Contact Cascade Experts</span>
          </button>
        </div>
      </div>
    </div>
  );
};
