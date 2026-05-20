import React from "react";
import { Wind, Phone, ShieldCheck, Clock, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FAQSection from "@/components/FAQSection";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "Emergency AC Repair Baton Rouge | Same-Day Service",
  description: "Baton Rouge's premium same-day AC repair specialists. 4.9★ rated diagnostics, NATE certified technicians, 24/7 emergency response. Call now!",
  path: "/services/ac-repair",
  keywords: [
    "AC repair Baton Rouge",
    "air conditioner repair Louisiana",
    "emergency AC repair Baton Rouge",
    "same-day cooling service Baton Rouge",
    "HVAC repair Baton Rouge"
  ]
});

export default function AcRepairPage() {
  const points = [
    "Expert diagnostics for all major cooling brands (Trane, Carrier, Lennox, etc.)",
    "Baton Rouge same-day dispatch fleet arriving within 1 to 2 hours of call",
    "Diagnostic fee applied in full toward your cooling repair costs",
    "EPA-certified handling of modern eco-friendly refrigerant refills",
    "100% Satisfaction Guarantee – we stand behind our repair craftsmanship"
  ];

  return (
    <>
      {/* Target Hero Fold */}
      <section className="relative overflow-hidden bg-slate-900 text-white pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25"></div>
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-blue/30 rounded-full blur-[100px] pointer-events-none -mr-20 -mt-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Urgency & benefits */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="self-start inline-flex items-center gap-2 bg-brand-blue/50 backdrop-blur-sm border border-brand-blue-dark/50 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
              </span>
              <span className="text-brand-green font-extrabold uppercase">Standby</span>
              <span className="text-slate-300">| AC Repairs Dispatched Immediately</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Same-Day Air Conditioning Repair in Baton Rouge
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Is your air conditioner blowing warm air, making grinding noises, or shutting off on a hot summer day? Don't wait. Our certified cooling diagnostic trucks are patrolling East Baton Rouge and surrounding areas right now.
            </p>

            <div className="flex flex-col gap-3 font-semibold text-sm text-slate-200 mt-2">
              {points.map((pt, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                href={BUSINESS_INFO.phoneLink}
                className="btn-pulse inline-flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-heading font-extrabold text-base py-4 px-8 rounded-xl shadow-lg transition-all"
              >
                <Phone className="h-5 w-5 fill-white" />
                <span>Call Dispatch: {BUSINESS_INFO.phone}</span>
              </a>
              <a
                href="#estimate-section"
                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 font-heading font-bold text-base py-4 px-8 rounded-xl transition-all"
              >
                <span>Request AC Diagnostic</span>
                <ChevronRight className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Custom compact Contact Form */}
          <div className="lg:col-span-5 w-full text-slate-800">
            <ContactForm initialService="ac-repair" isCompact={true} />
          </div>

        </div>
      </section>

      {/* Trust symbols bar */}
      <TrustBar />

      {/* Rich details SEO content */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight leading-tight">
            Comprehensive AC Diagnostics & Troubleshooting
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            When our expert technician arrives at your home, they don't just guess what's wrong. We run comprehensive diagnostic checks on your thermodynamic lines, blower components, thermostat signals, electrical connectors, and evaporator coils.
          </p>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Common cooling failures we diagnose and repair daily in Baton Rouge include:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 font-semibold border-l-4 border-brand-orange pl-5 py-2">
            <li>• Frozen or blocked evaporator coils</li>
            <li>• Blown capacitors and contactors</li>
            <li>• Failed fan motors and compressor issues</li>
            <li>• Leaking or low eco-friendly refrigerants</li>
            <li>• Clogged drain lines causing backup overflow</li>
            <li>• Electrical motherboard short circuits</li>
          </ul>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Once the issue is discovered, we present you with a flat-rate written estimate. We carry most standard replacement parts in our service trucks, allowing us to finish 90% of cooling repairs in a single visit.
          </p>
        </div>
      </section>

      {/* Booking Form section */}
      <section className="py-20 px-4 md:px-8 bg-slate-50 border-t border-slate-200" id="estimate-section">
        <div className="max-w-xl mx-auto flex flex-col gap-6">
          <div className="text-center mb-2 flex flex-col gap-2">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
              Book Online
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight">
              Request Your AC Repair Diagnostic
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Ready to rest comfortably? Fill out our form below, and our coordinator will confirm your same-day diagnostic technician visit.
            </p>
          </div>
          <ContactForm initialService="ac-repair" isCompact={false} />
        </div>
      </section>

      {/* FAQs */}
      <FAQSection />
    </>
  );
}
