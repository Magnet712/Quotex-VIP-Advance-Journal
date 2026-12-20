'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Gift, X, CheckCircle, ArrowRight } from 'lucide-react';

interface TrialOfferModalProps {
  open: boolean;
  onClose: () => void;
}

export default function TrialOfferModal({ open, onClose }: TrialOfferModalProps) {
  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md glass-panel p-6 rounded-2xl border border-purple-400/40 shadow-[0_0_40px_rgba(168,85,247,0.2)] space-y-5 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close trial modal"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-2 pr-6">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-purple-400/35 bg-purple-950/50 text-purple-200 text-[10px] font-mono font-bold uppercase tracking-wider">
            <span className="inline-flex items-center justify-center p-1 rounded-full bg-white/10 border border-purple-400/35 shadow-[0_0_10px_rgba(0,255,157,0.25)]">
              <Gift className="h-3 w-3 text-neon-green" />
            </span>
            <span>14 Days Free Trial</span>
          </div>
          <h3 className="text-xl font-bold font-mono text-slate-100 leading-snug">
            Unlock 14 Days of <span className="text-neon-green">Premium AI Signals</span> — Free
          </h3>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
            What&apos;s Included
          </p>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {[
              'Live AI OTC & Market Signals',
              'Magnet AI Intelligence & Daily Reports',
              'Full VIP Trading Journal & Analytics',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-neon-green shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-slate-900/70 border border-glass-border p-3.5 space-y-2 text-xs">
          <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-300">
            How It Works
          </p>
          <ol className="space-y-1.5 text-slate-300 leading-relaxed">
            <li><strong className="text-slate-100">Step 1:</strong> Register with your Quotex Trader ID.</li>
            <li><strong className="text-slate-100">Step 2:</strong> Admin verifies &amp; activates your 14-day trial.</li>
            <li><strong className="text-slate-100">Step 3:</strong> After 14 days, it auto-expires — pay only if you love it.</li>
          </ol>
          <p className="text-[10px] text-neon-green/90 font-mono pt-1">
            No credit card required.
          </p>
        </div>

        <div className="space-y-2.5 pt-1">
          <Link
            href="/register-info"
            onClick={onClose}
            className="w-full py-3 rounded-lg bg-neon-green text-slate-950 font-bold hover:bg-neon-green-hover text-xs sm:text-sm font-mono tracking-wider text-center transition-all shadow-lg glow-button flex items-center justify-center gap-2"
          >
            <span>Start Free 14-Day Trial</span>
            <ArrowRight className="h-4 w-4 text-slate-950" />
          </Link>
          <Link
            href="/login"
            onClick={onClose}
            className="block text-center text-xs text-slate-400 hover:text-purple-300 transition-colors"
          >
            Already registered? Sign In
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}
