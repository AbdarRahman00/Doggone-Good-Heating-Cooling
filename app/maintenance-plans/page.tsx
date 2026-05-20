import React from "react";
import { Check, ShieldCheck, Phone, HelpCircle, Flame, Wind, Clock, Award } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FAQSection from "@/components/FAQSection";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "Preventative HVAC Maintenance Plans Baton Rouge | Doggone Good",
  description: "Protect your home comfort with the Doggone Good Maintenance Plan. Bi-annual heating & cooling tune-ups, priority dispatch, 15% repair discount.",
  path: "/maintenance-plans"
});

export default function MaintenancePlansPage() {
  const inclusions = [
    "Bi-Annual tune-ups (1 Spring AC Tune-Up + 1 Fall Heating Tune-Up)",
    "Priority VIP dispatching – skip the queue during peak summer days",
    "15% Discount on all dynamic cooling and heating system repairs",
    "Full carbon monoxide screening for absolute safety",
    "No diagnostic fee when repairs are conducted during regular hours",
    "Maintains manufacturer warranties in full compliance",
    "Improves electrical efficiency by up to 15%"
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-blue-dark text-white py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            Comfort Agreements
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
            Preventative HVAC Maintenance Plans
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Avoid sudden breakdowns, lower your monthly power bills, and extend the lifespan of your cooling and heating systems.
          </p>
        </div>
      </section>

      {/* Trust validation */}
      <TrustBar />

      {/* Narrative details */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Plan Information */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-xs font-extrabold text-brand-orange uppercase tracking-wider">
              Protect Your Investment
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight leading-tight">
              The Doggone Good Comfort Agreement
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Just like a car needs oil changes, your heating and cooling systems require regular mechanical checkups to perform efficiently. Our <strong>Comfort Agreement</strong> takes the stress out of maintenance.
            </p>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We schedule automatic visits in the Spring (to prep your AC for the harsh Louisiana summer) and Fall (to inspect and clean your furnace for the winter).
            </p>

            {/* Checklist */}
            <div className="flex flex-col gap-3 mt-2">
              <h3 className="font-heading font-bold text-sm text-slate-800 uppercase tracking-wide">
                Plan Inclusions & VIP Benefits:
              </h3>
              {inclusions.map((inc, i) => (
                <div key={i} className="flex gap-2.5 items-start text-slate-700 text-sm font-medium">
                  <Check className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Pricing & Quick enrollment Card */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-slate-900 text-white rounded-3xl border-2 border-brand-orange/30 p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
              
              {/* Floating banner */}
              <div className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">
                Best Value
              </div>

              <div>
                <span className="text-brand-orange font-extrabold uppercase tracking-wider text-xs block mb-1">
                  PREMIUM PROTECTION
                </span>
                
                <h3 className="font-heading font-black text-2xl tracking-tight text-white mb-2">
                  Doggone Comfort Plan
                </h3>
                
                <div className="flex items-baseline gap-1 my-6 border-y border-slate-800 py-4">
                  <span className="text-3xl font-black text-white">$15</span>
                  <span className="text-slate-400 text-xs font-semibold">/ month</span>
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider ml-4">
                    (Billed Annually at $180)
                  </span>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  Enroll today and secure top-priority emergency diagnostic dispatch status, absolute manufacturer warranty verification, and double annual tune-ups.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={BUSINESS_INFO.phoneLink}
                  className="bg-brand-orange hover:bg-brand-orange-dark text-white font-heading font-extrabold text-sm py-4 px-6 rounded-xl text-center uppercase tracking-wider shadow-lg shadow-orange-500/20 transition-all active:scale-[0.98]"
                >
                  Call to Enroll: {BUSINESS_INFO.phone}
                </a>
                <span className="text-slate-500 text-[10px] text-center uppercase tracking-wider font-semibold">
                  Or submit the form below and check "Preventative Tune-Up"
                </span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Sign up form */}
      <section className="py-20 px-4 md:px-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-xl mx-auto flex flex-col gap-6">
          <div className="text-center mb-2 flex flex-col gap-2">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
              Sign Up
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight">
              Request Maintenance Agreement
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Fill out your home details below, and an enrollment dispatcher will contact you within minutes to finalize your comfort plan.
            </p>
          </div>
          
          <ContactForm initialService="maintenance" isCompact={false} />
        </div>
      </section>

      {/* FAQs */}
      <FAQSection />
    </>
  );
}
