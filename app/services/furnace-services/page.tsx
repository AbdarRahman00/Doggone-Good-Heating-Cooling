import React from "react";
import { Thermometer, Phone, ShieldCheck, ClipboardCheck, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FAQSection from "@/components/FAQSection";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "Professional Furnace Services & Tune-Ups Baton Rouge | Doggone Good",
  description: "Baton Rouge's premium furnace heating & safety tune-up specialists. Carbon monoxide screening, heat exchanger checks, NATE certified. Schedule now!",
  path: "/services/furnace-services",
  keywords: [
    "furnace maintenance Baton Rouge",
    "furnace tune-up Baton Rouge",
    "furnace safety inspection Louisiana",
    "heating service Baton Rouge",
    "furnace repair Baton Rouge"
  ]
});

export default function FurnaceServicesPage() {
  const points = [
    "16-point comprehensive heating safety & operational tune-up checklist",
    "Carbon monoxide emission testing to guarantee healthy indoor airflow",
    "Heat exchanger inspection to check for hidden combustion chamber cracks",
    "Burner cleaning & pilot flame adjustment to optimize fuel efficiency",
    "Flat-rate transparent quotes on any needed mechanical replacements"
  ];

  const steps = [
    {
      title: "16-Point Inspection",
      desc: "We perform a thorough 16-point inspection of your gas burners, ignition controls, safety switches, and motor components to ensure everything is operating at peak mechanical efficiency."
    },
    {
      title: "Carbon Monoxide Testing",
      desc: "Safety is our absolute priority. We conduct certified carbon monoxide screening to verify your heating system is venting all combustion exhaust completely outside your home."
    },
    {
      title: "Heat Exchanger Analysis",
      desc: "We examine the heat exchanger utilizing specialized high-definition camera probes to scan for micro-cracks that could allow toxic gas leaks to bypass your ventilation system."
    },
    {
      title: "Blower & Motor Calibration",
      desc: "Our NATE-certified technicians clean blower assembly parts, adjust belts, test capacitor outputs, and lubricate moving parts to prevent friction wear and high energy draw."
    }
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
              <Sparkles className="h-4 w-4 text-brand-orange animate-pulse" />
              <span className="text-brand-orange font-extrabold uppercase">Preventative Care</span>
              <span className="text-slate-300">| Complete Furnace Maintenance & Tune-Ups</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Premium Furnace Tune-Ups & Maintenance in Baton Rouge
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Don't wait for your furnace to break down on the coldest night of the year. Our premium safety tune-up keeps your heating system running efficiently, lowers your winter utility bills, and guarantees your family is safe from carbon monoxide risks.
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
                <span>Call for Service: {BUSINESS_INFO.phone}</span>
              </a>
              <a
                href="#estimate-section"
                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 font-heading font-bold text-base py-4 px-8 rounded-xl transition-all"
              >
                <span>Request Safety Tune-up</span>
                <ChevronRight className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Custom compact Contact Form */}
          <div className="lg:col-span-5 w-full text-slate-800">
            <ContactForm initialService="furnace-services" isCompact={true} />
          </div>

        </div>
      </section>

      {/* Trust symbols bar */}
      <TrustBar />

      {/* Narrative grid process steps */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
              Our Safety Tune-Up Program
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-blue-dark tracking-tight">
              4 Critical Areas of Safe Heating Maintenance
            </h2>
            <p className="text-slate-500 text-sm">
              We leave nothing to chance. Our comprehensive system checks ensure mechanical efficiency and absolute peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((st, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col gap-3">
                <span className="font-heading font-black text-brand-orange text-3xl block">0{i + 1}</span>
                <h3 className="font-heading font-extrabold text-lg text-brand-blue-dark">
                  {st.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form section */}
      <section className="py-20 px-4 md:px-8 bg-slate-50 border-t border-slate-200" id="estimate-section">
        <div className="max-w-xl mx-auto flex flex-col gap-6">
          <div className="text-center mb-2 flex flex-col gap-2">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
              Schedule Online
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight">
              Book Your Furnace Tune-Up
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Ready to guarantee your system is ready for winter drafts? Complete our request form below, and our dispatchers will confirm your visit.
            </p>
          </div>
          <ContactForm initialService="furnace-services" isCompact={false} />
        </div>
      </section>

      {/* FAQs */}
      <FAQSection />
    </>
  );
}
