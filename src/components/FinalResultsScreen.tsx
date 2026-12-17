import React, { useState } from 'react';
import { DecisionAnswers } from '../types';
import { NonLigneousResultView } from './NonLigneousResultView';
import { TechnologyExhibitionModal } from './TechnologyExhibitionModal';
import pyronetImg from '../assets/images/pyronet_pyrolysis_system_1794482063668.jpg';
import kiraImg from '../assets/images/kira_technology_biogs_1794482076841.jpg';
import {
  ExternalLink,
  CheckCircle2,
  Flame,
  ShieldCheck,
  Sparkles,
  FileText,
  ArrowRight,
  Factory,
  Mail,
} from 'lucide-react';

interface FinalResultsScreenProps {
  answers: DecisionAnswers;
  onRestart?: () => void;
  onOpenProducerMap: () => void;
  onOpenRelatedTools: () => void;
  onOpenContact: () => void;
  onJumpToQuestion: (qId: 'q1_residue' | 'q2_ligneous' | 'q3_volume') => void;
}

export const FinalResultsScreen: React.FC<FinalResultsScreenProps> = ({
  answers,
  onOpenProducerMap,
  onOpenRelatedTools,
  onOpenContact,
  onJumpToQuestion,
}) => {
  // If biomass is non-ligneous (Q2 = No), render the focused pre-treatment advisory screen
  if (answers.q2_ligneous === 'no') {
    return (
      <NonLigneousResultView
        answers={answers}
        onJumpToQuestion={onJumpToQuestion}
        onOpenContact={onOpenContact}
      />
    );
  }

  const [selectedTech, setSelectedTech] = useState<'pyronet' | 'kira' | null>(null);

  const isYesYesYes =
    answers.q1_residue === 'yes' &&
    answers.q2_ligneous === 'yes' &&
    (answers.q3_volume === 'tier_c' || answers.q3_volume === 'yes');

  const processTitle = isYesYesYes
    ? 'Continuous Pyrolysis Plant (> 100 t/yr)'
    : answers.q1_residue === 'no'
    ? 'Non-Residue Bio-Resource Pathway (LCA Required)'
    : answers.q2_ligneous === 'no'
    ? 'Non-Ligneous / Wet Waste Pathway (HTC / AD)'
    : answers.q3_volume === 'tier_b'
    ? 'Medium-Scale Pyrolysis Route (10–100 t/yr)'
    : answers.q3_volume === 'tier_a'
    ? 'Micro-Scale Pyrolysis Route (0–10 t/yr)'
    : 'Decentralized / Batch Pyrolysis Route (≤ 100 t/yr)';

  return (
    <div className="w-full space-y-8 animate-fadeIn py-2">
      {/* Main Results Container (Print Target) */}
      <div id="printable-report" className="bg-white rounded-2xl border-2 border-[#1B3A6B] p-6 sm:p-8 md:p-10 shadow-xl space-y-8 print:p-0 print:border-0 print:shadow-none">
        {/* Report Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#1B3A6B] bg-[#8BC53F]/20 px-3 py-1 rounded-full border border-[#8BC53F]/40">
              <Sparkles className="w-3.5 h-3.5 text-[#1B3A6B]" />
              <span>EU Interreg Cascade Final Report</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Biomass Thermochemical Decision Summary
            </h2>
            <p className="text-xs text-slate-500">
              Generated on {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} • Cascade Assessment ID: #CAS-{Math.floor(100000 + Math.random() * 900000)}
            </p>
          </div>
        </div>

        {/* 1. THREE-QUESTION RECAP MATRIX */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#1B3A6B]" />
            1. Feedstock Decision Tree Answers
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Q1 Box */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase">Question 1</span>
                <button onClick={() => onJumpToQuestion('q1_residue')} className="text-[10px] text-[#1B3A6B] font-semibold underline print:hidden">Edit</button>
              </div>
              <h4 className="text-xs font-bold text-slate-900">Residue Origin</h4>
              <div className="pt-1 flex items-center justify-between">
                <span className="text-sm font-extrabold text-slate-900">{answers.q1_residue === 'yes' ? 'Yes (Residue)' : 'No (Non-Residue)'}</span>
                {answers.q1_residue === 'yes' ? <CheckCircle2 className="w-4 h-4 text-[#8BC53F]" /> : <span className="w-2 h-2 rounded-full bg-amber-500" />}
              </div>
            </div>

            {/* Q2 Box */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase">Question 2</span>
                <button onClick={() => onJumpToQuestion('q2_ligneous')} className="text-[10px] text-[#1B3A6B] font-semibold underline print:hidden">Edit</button>
              </div>
              <h4 className="text-xs font-bold text-slate-900">Ligneous Structure</h4>
              <div className="pt-1 flex items-center justify-between">
                <span className="text-sm font-extrabold text-slate-900">{answers.q2_ligneous === 'yes' ? 'Yes (Ligneous)' : 'No (Non-Ligneous)'}</span>
                {answers.q2_ligneous === 'yes' ? <CheckCircle2 className="w-4 h-4 text-[#8BC53F]" /> : <span className="w-2 h-2 rounded-full bg-amber-500" />}
              </div>
            </div>

            {/* Q3 Box */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase">Question 3</span>
                <button onClick={() => onJumpToQuestion('q3_volume')} className="text-[10px] text-[#1B3A6B] font-semibold underline print:hidden">Edit</button>
              </div>
              <h4 className="text-xs font-bold text-slate-900">Biomass Availability</h4>
              <div className="pt-1 flex items-center justify-between">
                <span className="text-sm font-extrabold text-slate-900">
                  {answers.q3_volume === 'tier_c' || answers.q3_volume === 'yes'
                    ? 'Tier C (> 100 t/yr)'
                    : answers.q3_volume === 'tier_b'
                    ? 'Tier B (10–100 t/yr)'
                    : answers.q3_volume === 'tier_a'
                    ? 'Tier A (0–10 t/yr)'
                    : 'Not Selected'}
                </span>
                {answers.q3_volume === 'tier_c' || answers.q3_volume === 'yes' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#8BC53F]" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-sky-600" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2. RECOMMENDED PROCESS BANNER */}
        <div className="bg-gradient-to-br from-[#1B3A6B] via-[#0F2547] to-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
          <div className="flex items-center space-x-2 text-xs text-[#8BC53F] font-bold uppercase tracking-wider">
            <Flame className="w-4 h-4 text-[#8BC53F]" />
            <span>2. Recommended Thermochemical Route</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-2xl font-extrabold text-white">
                {processTitle}
              </h3>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                {isYesYesYes
                  ? 'Continuous automated pyrolysis operating at 450°C–700°C. Delivers 0.5–30 T/day biochar yield with autothermal syngas heat recovery.'
                  : 'Alternative thermochemical/biological route. See detailed post-treatment & LCA guidance below.'}
              </p>
            </div>

            {isYesYesYes && (
              <div className="bg-[#0F2547] border border-[#8BC53F]/40 p-3.5 rounded-xl text-slate-200 text-xs flex-shrink-0">
                <span className="block text-[10px] uppercase font-bold text-[#8BC53F]">Target Daily Output</span>
                <span className="text-xl font-extrabold text-white">0.5 – 30 T / day</span>
              </div>
            )}
          </div>
        </div>

        {/* 3. POST-TREATMENT & PARAMETER SUMMARY */}
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#1B3A6B]" />
            3. Post-Treatment Quality Parameter Roadmap
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            {/* Can be improved box */}
            <div className="p-4 rounded-xl bg-[#8BC53F]/10 border border-[#8BC53F]/30 space-y-2">
              <span className="font-bold text-[#1B3A6B] text-sm flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-[#8BC53F]" />
                5 Parameters Improved by Post-Treatment:
              </span>
              <ul className="space-y-1 text-slate-700 list-disc list-inside">
                <li><strong>Density:</strong> Pelleted or compressed to 500+ kg/m³ for logistics.</li>
                <li><strong>PAH:</strong> Secondary thermal baking &amp; degassing strips tar PAHs.</li>
                <li><strong>SSA (Surface Area):</strong> Steam activation elevates m²/g above 600+.</li>
                <li><strong>Particle Size:</strong> Milling/sieving formats to 2–5 mm or micronized powder.</li>
                <li><strong>Nutrients:</strong> Co-composting &amp; digestate quenching charges N-P-K.</li>
              </ul>
            </div>

            {/* Cannot be improved box */}
            <div className="p-4 rounded-xl bg-slate-100 border border-slate-300 space-y-2">
              <span className="font-bold text-slate-900 text-sm flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-slate-700" />
                2 Parameters Fixed During Pyrolysis / Feedstock:
              </span>
              <ul className="space-y-1 text-slate-700 list-disc list-inside">
                <li><strong>%C (Fixed Carbon):</strong> Established purely by peak HTT temperature &amp; residence time during primary pyrolysis.</li>
                <li><strong>Heavy Metals:</strong> Inherent to original feedstock purity; cannot be extracted cleanly post-pyrolysis.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. TECHNOLOGY DATABASE & EXHIBITION: PYRONET & KIRA TECHNOLOGIES */}
        <div className="pt-6 border-t border-slate-200 space-y-4 print:hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <Factory className="w-4 h-4 text-[#1B3A6B]" />
              4. Technology Exhibition &amp; Equipment Database
            </h3>
            <span className="text-xs text-slate-500">
              Commercial decentralized pyrolysis &amp; micro-CHP solutions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* PyroNet Card */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#1B3A6B] overflow-hidden transition-all shadow-sm flex flex-col justify-between group">
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  <img
                    src={pyronetImg}
                    alt="PyroNet Pyrolysis Heating Systems"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#1B3A6B]/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20">
                    Switzerland • PyroHeat &amp; PyroFarm
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-[#1B3A6B] transition-colors">
                      PyroNet Pyrolysis Heating Systems
                    </h4>
                    <p className="text-xs text-slate-500 font-medium">
                      Automated wood gasification &amp; decentralised biochar heating
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Decentralized heating systems (9 kW – 60+ kW) converting wood chips or pellets into domestic and farm heating while locking carbon permanently into EBC-certified biochar.
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      9 – 60+ kW Heat
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#1B3A6B]">
                      EBC-AgroBio Certified
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                      -280g CO₂/kWh
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-3 flex items-center justify-between gap-3 border-t border-slate-200/60 mt-1">
                <button
                  type="button"
                  onClick={() => setSelectedTech('pyronet')}
                  className="text-xs font-bold text-[#1B3A6B] hover:text-[#0F2547] underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Read more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="https://pyronet.ch/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#1B3A6B] hover:bg-[#0F2547] transition-colors shadow-sm cursor-pointer"
                >
                  <span>Visit pyronet.ch</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>

            {/* KiRa Technology Card */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#1B3A6B] overflow-hidden transition-all shadow-sm flex flex-col justify-between group">
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  <img
                    src={kiraImg}
                    alt="KiRa Technology BioGS-1.0"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#1B3A6B]/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20">
                    Italy • BioGS-1.0 Micro-CHP
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-[#1B3A6B] transition-colors">
                      KiRa Technology (BioGS-1.0)
                    </h4>
                    <p className="text-xs text-slate-500 font-medium">
                      Carbon-negative micro-CHP biomass cogeneration &amp; biochar
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Compact modular cogeneration unit converting residual agricultural biomass and pellets into electricity via an integrated Stirling engine, high-efficiency heating (&gt;94%), and premium biochar.
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      &gt;94% Total Efficiency
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#1B3A6B]">
                      Stirling Engine Micro-CHP
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                      Carbon-Negative
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-3 flex items-center justify-between gap-3 border-t border-slate-200/60 mt-1">
                <button
                  type="button"
                  onClick={() => setSelectedTech('kira')}
                  className="text-xs font-bold text-[#1B3A6B] hover:text-[#0F2547] underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Read more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="https://www.kiratechnology.com/en/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#1B3A6B] hover:bg-[#0F2547] transition-colors shadow-sm cursor-pointer"
                >
                  <span>Visit kiratechnology.com</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Action (Applies to all flows) */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
          <p className="text-xs text-slate-500">
            Have questions about feedstock suitability, equipment sizing, or local testing?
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

      {/* Technology Exhibition Modal (Read More) */}
      <TechnologyExhibitionModal
        technologyId={selectedTech}
        onClose={() => setSelectedTech(null)}
      />
    </div>
  );
};
