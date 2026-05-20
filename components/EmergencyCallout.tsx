"use client";

import React from "react";
import { Phone, ShieldAlert, Zap, Clock } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function EmergencyCallout() {
  return (
    <section className="py-12 px-4 md:px-8 bg-slate-900 text-white relative overflow-hidden">
      {/* Background visual beam */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-950/20 via-brand-blue-dark/50 to-transparent"></div>
      
      {/* Dynamic blinking orange ambient light */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2"></div>

      <div className="relative max-w-5xl mx-auto border-2 border-brand-orange/40 rounded-3xl bg-slate-950/80 p-8 md:p-12 shadow-2xl flex flex-col lg:flex-row justify-between items-center gap-8">
        
        {/* Left Column: Urgent details */}
        <div className="flex flex-col gap-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-red-950/60 border border-red-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide self-center lg:self-start">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
            <span className="text-red-500 font-extrabold uppercase tracking-widest">24/7 Dispatching</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight max-w-xl">
            HVAC Broken & Need Help Immediately?
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Don't suffer in extreme heat or freezing drafts. Our emergency diagnostic crews are on standby in the Baton Rouge area right now. We fix AC units, furnaces, and heat pumps fast.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-semibold text-slate-400 mt-2">
            <span className="flex items-center gap-1.5">
              <Zap className="h-4.5 w-4.5 text-brand-orange" /> Same-Day Restoration
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4.5 w-4.5 text-brand-orange" /> Trucks Dispatched Within 15 Mins
            </span>
          </div>
        </div>

        {/* Right Column: Phone dial CTA */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneLink}
            className="btn-pulse flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-heading font-black text-xl md:text-2xl py-5 px-8 rounded-2xl shadow-xl shadow-red-600/20 transition-all hover:scale-[1.03] active:scale-[0.97]"
          >
            <Phone className="h-6 w-6 fill-white text-white" />
            <span>{BUSINESS_INFO.phone}</span>
          </a>
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
            Tap to Speak to a Dispatcher Instantly
          </span>
        </div>

      </div>
    </section>
  );
}
