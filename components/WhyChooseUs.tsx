"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, BadgeDollarSign, HeartHandshake, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: Truck,
      title: "Fast Response Time",
      desc: "AC quit in July? We operate a modern fleet with real-time GPS dispatching to arrive at your Baton Rouge home usually within 1 to 2 hours of your call."
    },
    {
      icon: BadgeDollarSign,
      title: "Honest Upfront Pricing",
      desc: "We charge flat-rate pricing. You will approve a detailed written diagnostic estimate before any repair work begins. No surprises, no hidden fees, no games."
    },
    {
      icon: HeartHandshake,
      title: "Baton Rouge Proud",
      desc: "We are locally owned and family operated. We know Louisiana's intense humidity, local electrical grids, and regional building codes inside and out."
    },
    {
      icon: ShieldCheck,
      title: "100% Satisfaction Guarantee",
      desc: "Our job isn't done until you are comfortable. If a repair or system replacement isn't working flawlessly, we will return and resolve it at zero cost."
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-white overflow-hidden relative">
      {/* Subtle ambient blur */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-100 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 -ml-40"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Visual graphic & summary list */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            The Doggone Good Standard
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-blue-dark tracking-tight leading-tight">
            HVAC Services Built on Trust, Speed & Quality
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            We know how frustrating HVAC issues are. That's why we have built our reputation around absolute reliability. When we show up, we treat your home like our own.
          </p>

          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
              <span className="text-slate-700 text-sm font-semibold">Fully NATE-Certified Tradesmen Only</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
              <span className="text-slate-700 text-sm font-semibold">Fully Licensed, Insured & EPA Certified</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
              <span className="text-slate-700 text-sm font-semibold">Premium Products (Trane, Carrier, Lennox)</span>
            </div>
          </div>
        </div>

        {/* Right Column: Grid of key features */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 relative">
          {points.map((pt, index) => {
            const Icon = pt.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col gap-4 hover:border-brand-blue/15 hover:bg-slate-50/50 transition-all duration-300"
              >
                <div className="bg-brand-blue text-white p-3 rounded-xl self-start shadow-md shadow-blue-500/10">
                  <Icon className="h-6 w-6 stroke-[2]" />
                </div>
                <h3 className="font-heading font-extrabold text-lg text-brand-blue-dark">
                  {pt.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {pt.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
