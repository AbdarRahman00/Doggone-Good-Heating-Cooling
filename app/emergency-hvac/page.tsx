import React from "react";
import { Phone, ShieldAlert, Clock, AlertOctagon, HelpCircle, CheckCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FAQSection from "@/components/FAQSection";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "24/7 Emergency AC & Heating Repair Baton Rouge | Doggone Good",
  description: "Need urgent HVAC repair? Our expert cooling and heating teams are on standby in Baton Rouge. 1-2 hour response times, flat-rate transparent pricing.",
  path: "/emergency-hvac"
});

export default function EmergencyPage() {
  return (
    <>
      {/* High Alert Hero Banner */}
      <section className="bg-slate-950 text-white py-16 px-4 md:px-8 border-b-2 border-red-600 relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
          {/* Left Column: Direct Call conversion */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-red-950 border border-red-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide self-center lg:self-start">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              <span className="text-red-500 font-extrabold uppercase tracking-widest">CRITICAL EMERGENCY DISPATCH</span>
            </div>

            <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
              24/7 Emergency AC & Heating Repair in Baton Rouge
            </h1>
            
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Is your cooling system down on a blistering summer afternoon, or furnace shut off in a freeze? Don't wait. We have fully stocked service fleets patrolling your neighborhood right now.
            </p>

            {/* Quick Benefits list */}
            <div className="flex flex-col gap-3 font-semibold text-sm text-slate-200 mt-2">
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <Clock className="h-5 w-5 text-red-500 shrink-0" />
                <span>On-Site Diagnostics Usually Within 1–2 Hours</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <CheckCircle className="h-5 w-5 text-red-500 shrink-0" />
                <span>Flat-Rate Pricing – Written Estimate Approved Upfront</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2.5">
                <AlertOctagon className="h-5 w-5 text-red-500 shrink-0" />
                <span>Zero Hidden Fees or After-Hour Surcharge Traps</span>
              </div>
            </div>

            {/* Call Dial button */}
            <div className="flex flex-col items-center lg:items-start gap-3 mt-4">
              <a
                href={BUSINESS_INFO.phoneLink}
                className="btn-pulse flex items-center justify-center gap-3.5 bg-red-600 hover:bg-red-700 text-white font-heading font-black text-xl sm:text-2xl py-5 px-8 rounded-2xl shadow-2xl shadow-red-600/35 transition-all hover:scale-[1.03]"
              >
                <Phone className="h-6 w-6 fill-white text-white" />
                <span>Call Emergency Dispatch: {BUSINESS_INFO.phone}</span>
              </a>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                We Answer Live 24 Hours a Day, 365 Days a Year
              </span>
            </div>
          </div>

          {/* Right Column: Emergency Form */}
          <div className="lg:col-span-5 w-full text-slate-800" id="emergency-form">
            <div className="bg-red-50 border border-red-200 rounded-2xl px-5 py-3 text-red-800 text-xs font-bold text-center mb-4 flex items-center justify-center gap-2">
              <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
              <span>Priority dispatch assigned for online form bookings!</span>
            </div>
            <ContactForm initialService="emergency-hvac" isCompact={true} />
          </div>
        </div>
      </section>

      {/* Trust badging section */}
      <TrustBar />

      {/* Information text layout */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight leading-tight">
            How Doggone Good Solves Your HVAC Emergency
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            When you call Doggone Good Heating & Cooling, you aren't just getting an answering service. You speak to a live, trained local dispatcher who maps your neighborhood and dispatches the closest mobile technician immediately.
          </p>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Our NATE-certified field professionals drive trucks fully loaded with state-of-the-art diagnostic sensors, contactors, capacitors, fan motors, and standard thermodynamic cooling agents to fix 90% of cooling and heating systems on their very first visit.
          </p>

          <div className="mt-6 border-t border-slate-100 pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2 p-4 bg-slate-50 rounded-xl">
              <span className="font-heading font-black text-brand-orange text-lg">STEP 1</span>
              <span className="font-bold text-sm text-brand-blue-dark">Call or Submit Form</span>
              <span className="text-slate-500 text-xs">Immediate response, dispatch scheduled right away.</span>
            </div>
            <div className="flex flex-col gap-2 p-4 bg-slate-50 rounded-xl">
              <span className="font-heading font-black text-brand-orange text-lg">STEP 2</span>
              <span className="font-bold text-sm text-brand-blue-dark">Truck Dispatched</span>
              <span className="text-slate-500 text-xs">Arrives in 1-2 hours with complete set of tools and spares.</span>
            </div>
            <div className="flex flex-col gap-2 p-4 bg-slate-50 rounded-xl">
              <span className="font-heading font-black text-brand-orange text-lg">STEP 3</span>
              <span className="font-bold text-sm text-brand-blue-dark">System Fixed!</span>
              <span className="text-slate-500 text-xs">Enjoy immediate comfort, covered by 100% guarantee.</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ block */}
      <FAQSection />
    </>
  );
}
