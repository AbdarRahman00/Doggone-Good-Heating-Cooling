"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Calendar, Star, ShieldCheck, CheckCircle2, ChevronRight } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import ContactForm from "./ContactForm";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Background elegant grid pattern & light beams */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25"></div>
      
      {/* Accent Orange/Blue ambient glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-blue/30 rounded-full blur-[120px] pointer-events-none -mr-40 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-orange/15 rounded-full blur-[100px] pointer-events-none -ml-20 -mb-20"></div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: High-trust conversion messages */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Active status pulse badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="self-start inline-flex items-center gap-2 bg-brand-blue/50 backdrop-blur-sm border border-brand-blue-dark/50 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
            </span>
            <span className="text-brand-green font-extrabold uppercase">Active</span>
            <span className="text-slate-300">| Emergency HVAC Dispatch Standby</span>
          </motion.div>

          {/* Primary Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white"
          >
            Fast, Reliable <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">HVAC Repair</span> in Baton Rouge
          </motion.h1>

          {/* Subheadline detailing core value */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl"
          >
            Is your AC blowing warm air or furnace shutting down? Get top-rated same-day repairs, replacements, and checkups from Baton Rouge's preferred 4.9★ experts. Honest pricing, no gimmicks.
          </motion.p>

          {/* Core Trust Signals list */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200 mt-2"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0" />
              <span>Diagnostic fee applied to your repair</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0" />
              <span>NATE-certified local technicians</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0" />
              <span>24/7 emergency dispatch support</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0" />
              <span>100% Satisfaction Guarantee</span>
            </div>
          </motion.div>

          {/* Direct CTA Buttons block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-4"
          >
            <a
              href={BUSINESS_INFO.phoneLink}
              className="btn-pulse inline-flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-heading font-extrabold text-base py-4 px-8 rounded-xl shadow-2xl shadow-orange-500/30 hover:scale-[1.03] active:scale-[0.97] transition-all"
            >
              <Phone className="h-5 w-5 fill-white" />
              <span>Call Now: {BUSINESS_INFO.phone}</span>
            </a>
            
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 font-heading font-bold text-base py-4 px-8 rounded-xl hover:scale-[1.03] active:scale-[0.97] transition-all"
            >
              <span>Get Free Estimate</span>
              <ChevronRight className="h-4.5 w-4.5" />
            </Link>
          </motion.div>

          {/* Bottom Review Anchor */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center gap-3 border-t border-slate-800/80 pt-6 mt-4"
          >
            <div className="flex text-brand-orange">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-brand-orange text-brand-orange" />
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-300">
              <span className="text-white font-extrabold text-base">4.9★</span> Rating from 480+ Happy Baton Rouge Families
            </span>
          </motion.div>

        </div>

        {/* Right Column: Dynamic Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5 w-full text-slate-800"
          id="hero-form"
        >
          <ContactForm isCompact={true} />
        </motion.div>
      </div>
    </section>
  );
}
