import React, { useState } from 'react';
import { DecisionAnswers } from '../types';
import { X, Mail, Send, CheckCircle2, HelpCircle, ShieldCheck } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  answers: DecisionAnswers;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, answers }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    region: 'North-West Europe',
    message: `Inquiry regarding biomass thermochemical process decision:
Residue Status: ${answers.q1_residue || 'Not answered'}
Ligneous Composition: ${answers.q2_ligneous || 'Not answered'}
Annual Availability: ${
      answers.q3_volume === 'tier_c' || answers.q3_volume === 'yes'
        ? 'Tier C: Industrial (> 100 t/yr)'
        : answers.q3_volume === 'tier_b'
        ? 'Tier B: Medium Scale (10–100 t/yr)'
        : answers.q3_volume === 'tier_a'
        ? 'Tier A: Micro Scale (0–10 t/yr)'
        : 'Not answered'
    }

Requesting expert consultation from Cascade Interreg project team.`,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-xl w-full flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#1B3A6B] text-white p-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Contact Cascade Biomass Experts</h3>
              <p className="text-xs text-slate-300">
                Direct inquiry to EU Interreg Cascade Circular Economy Team
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Close contact modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">Inquiry Sent Successfully!</h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you for reaching out. A regional Cascade biomass specialist will review your feedstock parameters and respond within 2 business days.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="mt-2 px-6 py-2 rounded-xl bg-[#1B3A6B] text-white text-xs font-bold hover:bg-[#12284b] transition-colors cursor-pointer"
              >
                Return to Assessment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-800">
              <div>
                <label className="block font-bold text-slate-900 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Helena Van Der Berg"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="helena@biomass-coop.eu"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-900 mb-1">Organization / Co-op</label>
                  <input
                    type="text"
                    placeholder="Regional Forestry Hub"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-900 mb-1">Pre-Filled Decision Summary Message</label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-600 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Submitted under EU Interreg Cascade privacy policy. No commercial spam.</span>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-slate-700 bg-slate-100 font-semibold hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center px-6 py-2 rounded-xl text-slate-950 font-bold bg-[#8BC53F] hover:bg-[#7db435] transition-colors shadow-md"
                >
                  <Send className="w-3.5 h-3.5 mr-1.5" />
                  Send Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
