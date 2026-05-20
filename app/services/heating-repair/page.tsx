import React from "react";
import { Flame, Phone, ShieldCheck, Clock, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FAQSection from "@/components/FAQSection";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "Emergency Heating & Furnace Repair Baton Rouge | Doggone Good",
  description: "Baton Rouge's premium heating & furnace repair specialists. Same-day diagnostics, carbon monoxide screenings, NATE certified. Call now!",
  path: "/services/heating-repair",
  keywords: [
    "heating repair Louisiana",
    "heater repair Baton Rouge",
    "furnace repair Baton Rouge",
    "emergency heating repair Baton Rouge",
    "HVAC repair Baton Rouge"
  ]
});

export default function HeatingRepairPage() {
  const points = [
    "Diagnostics and mechanical repairs on gas furnaces, heat pumps, & ductless systems",
    "Baton Rouge heating technicians dispatched same-day with complete tools",
    "Comprehensive carbon monoxide gas leak screening on every heater call",
    "Detailed heat exchanger crack evaluations for absolute winter home safety",
    "Flat-rate pricing – approve the written repair quote upfront before work begins"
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
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-red-500 font-extrabold uppercase">Active</span>
              <span className="text-slate-300">| Heating Crews on Winter Standby</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Emergency Heating & Furnace Repair in Baton Rouge
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Don't suffer through freezing cold snaps or drafty winter evenings. Our certified heating technicians are background-checked, fully insured, and prepared to restore your furnace or heat pump safely and fast.
            </p>

            <div className="flex flex-col gap-3 font-semibold text-sm text-slate-200 mt-2">
              {points.map((pt, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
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
                <span>Call Heating Dispatch: {BUSINESS_INFO.phone}</span>
              </a>
              <a
                href="#estimate-section"
                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 font-heading font-bold text-base py-4 px-8 rounded-xl transition-all"
              >
                <span>Request Heater Diagnostic</span>
                <ChevronRight className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Custom compact Contact Form */}
          <div className="lg:col-span-5 w-full text-slate-800">
            <ContactForm initialService="heating-repair" isCompact={true} />
          </div>

        </div>
      </section>

      {/* Trust symbols bar */}
      <TrustBar />

      {/* Rich details SEO content */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight leading-tight">
            Comprehensive Winter Comfort & Carbon Monoxide Screening
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Heating systems represent distinct mechanical risks. Gas burners, carbon monoxide fumes, high-voltage ignition systems, and heat exchangers require trained certified trade professionals to manage safely.
          </p>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Common heater failures we diagnose and repair daily in Baton Rouge include:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 font-semibold border-l-4 border-brand-orange pl-5 py-2">
            <li>• Broken thermocouple or pilot ignition failure</li>
            <li>• Cracked heat exchanger leaks (carbon monoxide hazard)</li>
            <li>• Clogged burners causing delayed combustion</li>
            <li>• Failed limit switch causing blower to run constantly</li>
            <li>• Heat pump reversing valve malfunctions</li>
            <li>• Thermostat signal interruptions</li>
          </ul>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            We run a carbon monoxide screening and double-check your heat exchanger on every single heating service call we conduct. Your safety and comfort are our top priorities.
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
              Request Your Heating Repair Diagnostic
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Ready to feel warm and safe? Fill out our form below, and our coordinator will confirm your same-day diagnostic technician visit.
            </p>
          </div>
          <ContactForm initialService="heating-repair" isCompact={false} />
        </div>
      </section>

      {/* FAQs */}
      <FAQSection />
    </>
  );
}
