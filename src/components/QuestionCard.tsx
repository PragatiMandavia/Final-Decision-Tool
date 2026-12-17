import React from 'react';
import { QuestionId, AnswerValue } from '../types';
import { CheckCircle2, HelpCircle, Info, Check } from 'lucide-react';

interface QuestionCardProps {
  questionId: QuestionId;
  currentAnswer: AnswerValue;
  onSelectAnswer: (answer: any) => void;
}

interface QuestionDetails {
  number: number;
  title: string;
  questionText: string;
  subtitle: string;
  yesDescription: string;
  noDescription: string;
  yesExamples: string[];
  noExamples: string[];
  contextTip: string;
}

interface TierOption {
  id: 'tier_a' | 'tier_b' | 'tier_c';
  tierLabel: string;
  title: string;
  description: string;
  typicalOperators: string[];
}

const Q3_TIERS: TierOption[] = [
  {
    id: 'tier_a',
    tierLabel: 'TIER A',
    title: 'Micro Scale (0 – 10 tonnes / year)',
    description: '0–10 tonnes dry matter of ligneous biomass input per year. Suited to smallholdings, community agroforestry, garden maintenance, or small carpentry yards.',
    typicalOperators: [
      'Smallholders, orchards, and permaculture sites',
      'Community woodland groups and localized arborists',
      'Small carpentry workshops and joinery yards',
    ],
  },
  {
    id: 'tier_b',
    tierLabel: 'TIER B',
    title: 'Medium Scale (10 – 100 tonnes / year)',
    description: '10 to 100 tonnes dry matter input per year. Suited to farm-scale operations, rural cooperatives, agricultural estates, and local biomass management.',
    typicalOperators: [
      'Working farming estates and agricultural cooperatives',
      'Local forestry and landscape maintenance contractors',
      'Small sawmills and decentralized biomass hubs',
    ],
  },
  {
    id: 'tier_c',
    tierLabel: 'TIER C',
    title: 'Industrial Scale (> 100 tonnes / year)',
    description: 'Over 100 tonnes dry matter input per year. Suited to SME commercial operators, regional municipal processing authorities, and dedicated biochar hubs.',
    typicalOperators: [
      'Small and medium-sized enterprises (SME commercial scale)',
      'Regional municipal waste & green maintenance authorities',
      'Commercial sawmills and centralized biochar production hubs',
    ],
  },
];

const QUESTIONS_CONFIG: Record<QuestionId, QuestionDetails> = {
  q1_residue: {
    number: 1,
    title: 'Biomass Origin & Residue Status',
    questionText: 'Is your biomass considered a residue?',
    subtitle: 'Determine whether the material is a secondary co-product, byproduct, or plant residue rather than a primary purpose-grown energy or food crop.',
    yesDescription: 'Any plant or organic residue generated as an unavoidable secondary stream from landscape management, agriculture, forestry, wood processing, or municipal maintenance — not limited to wood.',
    noDescription: 'Material cultivated primarily as a dedicated energy or food crop (e.g., purpose-grown maize, virgin timber harvested solely for energy).',
    yesExamples: [
      'Landscape management residues (grass clippings, knotweed, reed)',
      'Agricultural straw, hay & seed husks',
      'Forestry thinnings & pruning residues',
      'Sawmill sawdust & untreated wood offcuts',
    ],
    noExamples: [
      'Purpose-grown energy maize',
      'Virgin whole-tree timber harvest',
      'Short-rotation coppice on prime land',
      'Food crops diverted for fuel',
    ],
    contextTip: 'All kinds of plant residues may be considered. In EU circular economy practice (RED II/III), using true residues avoids land-use competition and qualifies biochar projects for carbon sequestration credits.',
  },
  q2_ligneous: {
    number: 2,
    title: 'Biomass Structural Composition',
    questionText: 'Is your biomass mostly ligneous?',
    subtitle: 'Assess whether your dry plant material is rich in woody or fibrous lignin & carbon rather than soft, wet, or nitrogen-rich organic matter.',
    yesDescription: 'Fibrous, woody-stemmed, or carbon-rich dry plant material with a high lignin & cellulose structure, low ash (<5%), and low moisture when dried.',
    noDescription: 'Soft, wet, herbaceous, or nitrogen/sludge-rich organic matter with high moisture or mineral content (note: grass can be used if dried, though straw or hay is generally better suited).',
    yesExamples: [
      'Knotweed, reed & flax stems',
      'Dry straw & hay',
      'Wood chips, tree bark & forest slash',
      'Nut shells & fruit stones',
    ],
    noExamples: [
      'Fresh green grass clippings & food waste',
      'Animal manure & liquid slurry',
      'Anaerobic digestate cake',
      'Sewage sludge & paper mill bio-sludge',
    ],
    contextTip: 'Pyrolysis works best with carbon-rich, dry fibrous or woody biomass. While grass can be used, drier straw or hay usually performs better.',
  },
  q3_volume: {
    number: 3,
    title: 'Annual Biomass Availability',
    questionText: 'Select your annual biomass throughput scale',
    subtitle: 'Select the operational throughput tier available per year. System thermodynamics, capital costs, and automation requirements scale non-linearly.',
    yesDescription: 'High volume feedstock supply (>100 t/year).',
    noDescription: 'Low or medium volume feedstock supply (<=100 t/year).',
    yesExamples: [],
    noExamples: [],
    contextTip: 'Pyrolysis should be directed toward residual biomass streams with no other material use — taking precedence over simple energy combustion.',
  },
};

export const QuestionCard: React.FC<QuestionCardProps> = ({
  questionId,
  currentAnswer,
  onSelectAnswer,
}) => {
  // Dedicated Horizontal Tier Selection Layout for Question 3
  if (questionId === 'q3_volume') {
    return (
      <div className="w-full space-y-6 animate-fadeIn py-2">
        {/* Question Header Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-10 h-10 rounded-xl bg-[#1B3A6B] text-white flex items-center justify-center font-bold text-lg shadow-md shrink-0">
              Q3
            </span>
            <div>
              <span className="inline-block text-xs font-bold text-[#8BC53F] uppercase tracking-wider">
                Decision Gate 3 of 3
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B3A6B] tracking-tight">
                Annual Biomass Availability
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed sm:pl-13">
            Select the operational throughput tier available per year. System thermodynamics, capital costs, and automation requirements scale non-linearly.
          </p>
        </div>

        {/* Horizontal Options Grid: Tier A, Tier B, Tier C */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {Q3_TIERS.map((tier) => {
            const isSelected = currentAnswer === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectAnswer(tier.id)}
                className={`relative text-left p-5 sm:p-6 rounded-2xl border-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 flex flex-col justify-between h-full group ${
                  isSelected
                    ? 'bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-500/20 shadow-lg'
                    : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md'
                }`}
                aria-label={`Select ${tier.title}`}
                aria-pressed={isSelected}
              >
                <div>
                  {/* Top Bar: Tier Badge and Radio Indicator */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span
                      className={`text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
                        isSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-[#1B3A6B] border border-slate-200'
                      }`}
                    >
                      {tier.tierLabel}
                    </span>

                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'border-2 border-slate-300 bg-white group-hover:border-slate-400'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#1B3A6B] transition-colors leading-snug mb-2">
                    {tier.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {tier.description}
                  </p>
                </div>

                {/* Typical Operators Box */}
                <div className="w-full bg-slate-50/90 rounded-xl p-3.5 border border-slate-200/80 mt-auto">
                  <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Typical Operators:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {tier.typicalOperators.map((operator, idx) => (
                      <li key={idx} className="flex items-start">
                        <span
                          className={`w-1.5 h-1.5 rounded-full mr-2 shrink-0 mt-1.5 transition-colors ${
                            isSelected ? 'bg-emerald-500' : 'bg-slate-400'
                          }`}
                        />
                        <span className="leading-snug">{operator}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>

        {/* Cascade Priority & Scale Insight Card */}
        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-start space-x-3 text-slate-700 text-xs sm:text-sm">
          <Info className="w-5 h-5 text-[#1B3A6B] flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[#1B3A6B] block mb-0.5">
              Cascade Priority &amp; Scale Insight:
            </span>
            <p className="text-slate-600 leading-relaxed">
              Pyrolysis should be directed toward residual streams that have no other material use — taking precedence over simple energy combustion. Capital cost per tonne also rises as throughput falls: micro-scale favors mechanical simplicity, while industrial throughput justifies automated gas handling and continuous control.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const config = QUESTIONS_CONFIG[questionId];

  return (
    <div className="w-full space-y-6 animate-fadeIn py-2">
      {/* Question Header Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center space-x-3">
          <span className="w-10 h-10 rounded-xl bg-[#1B3A6B] text-white flex items-center justify-center font-bold text-lg shadow-md">
            Q{config.number}
          </span>
          <div>
            <span className="text-xs font-bold text-[#8BC53F] uppercase tracking-wider">
              Decision Tree Question {config.number} of 3
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B3A6B] tracking-tight">
              {config.questionText}
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-13">
          {config.subtitle}
        </p>

        {questionId === 'q2_ligneous' && (
          <div className="sm:ml-13 mt-2 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2 text-xs font-extrabold uppercase tracking-wider text-[#1B3A6B]">
              <Info className="w-4 h-4 text-[#8BC53F] shrink-0" />
              <span>Understanding Plant Structure (Quick Guide)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
                <strong className="text-slate-900 block mb-0.5">Cellulose &amp; Hemicellulose</strong>
                Structural plant fibers forming the main bulk of stems, leaves, grass, and straw.
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
                <strong className="text-slate-900 block mb-0.5">Lignin (The Natural &ldquo;Glue&rdquo;)</strong>
                Gives plants rigidity and forms the carbon-dense backbone (also linked to condensable PAC/oil compounds during thermal breakdown).
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
                <strong className="text-slate-900 block mb-0.5">What Pyrolysis Prefers</strong>
                Depending on the end application, more or less lignin is needed — generally, dry, carbon-rich woody or fibrous material works best (straw or hay outperforms fresh grass).
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Yes / No Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* YES OPTION CARD */}
        <button
          onClick={() => onSelectAnswer('yes')}
          className={`relative text-left p-6 rounded-2xl border-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 ${
            currentAnswer === 'yes'
              ? 'bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-500/20 shadow-lg'
              : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md'
          }`}
          aria-label="Select Yes answer"
          aria-pressed={currentAnswer === 'yes'}
        >
          {/* Top Selection Pill */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm ${
                  currentAnswer === 'yes'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {currentAnswer === 'yes' ? <Check className="w-4 h-4 stroke-[3]" /> : 'A'}
              </span>
              <span className="text-lg font-bold text-slate-900">Yes</span>
            </div>

            {currentAnswer === 'yes' && (
              <span className="bg-emerald-600 text-white text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Selected
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4 font-medium">
            {config.yesDescription}
          </p>

          {/* Examples list */}
          <div className="pt-3 border-t border-slate-200/80">
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              Typical Qualifying Examples:
            </span>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {config.yesExamples.map((ex, idx) => (
                <li key={idx} className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 flex-shrink-0" />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </button>

        {/* NO OPTION CARD */}
        <button
          onClick={() => onSelectAnswer('no')}
          className={`relative text-left p-6 rounded-2xl border-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-400 ${
            currentAnswer === 'no'
              ? 'bg-slate-100/90 border-slate-600 ring-2 ring-slate-500/20 shadow-lg'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
          }`}
          aria-label="Select No answer"
          aria-pressed={currentAnswer === 'no'}
        >
          {/* Top Selection Pill */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm ${
                  currentAnswer === 'no'
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {currentAnswer === 'no' ? <Check className="w-4 h-4 stroke-[3]" /> : 'B'}
              </span>
              <span className="text-lg font-bold text-slate-900">No</span>
            </div>

            {currentAnswer === 'no' && (
              <span className="bg-slate-800 text-white text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Selected
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4 font-medium">
            {config.noDescription}
          </p>

          {/* Examples list */}
          <div className="pt-3 border-t border-slate-200/80">
            <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              Non-Qualifying / Alternative Examples:
            </span>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {config.noExamples.map((ex, idx) => (
                <li key={idx} className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-2 flex-shrink-0" />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </button>
      </div>

      {/* Contextual Helper Tip Card */}
      <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-start space-x-3 text-slate-700 text-xs sm:text-sm">
        <HelpCircle className="w-5 h-5 text-[#1B3A6B] flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-[#1B3A6B] block mb-0.5">
            EU Interreg Cascade Methodology Insight
          </span>
          <p className="text-slate-600 leading-relaxed">
            {config.contextTip}
          </p>
        </div>
      </div>
    </div>
  );
};
