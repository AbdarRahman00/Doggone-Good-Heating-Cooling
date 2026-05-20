import React from "react";
import { Cpu, Phone, ShieldCheck, DollarSign, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FAQSection from "@/components/FAQSection";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "New AC Installation & Replacement Baton Rouge | Doggone Good",
  description: "Upgrade to a high-efficiency AC. We offer free estimates, NATE-certified system installations, and flexible financing in Baton Rouge.",
  path: "/services/installation",
  keywords: [
    "AC installation Baton Rouge",
    "new air conditioner Louisiana",
    "HVAC replacement Baton Rouge",
    "high efficiency heat pump Baton Rouge",
    "furnace installation Baton Rouge"
  ]
});

export default function InstallationPage() {
  const steps = [
    {
      title: "Free On-Site Estimate",
      desc: "An expert installation specialist evaluates your home layout, duct condition, insulation, and calculates specific heating/cooling loads entirely for free."
    },
    {
      title: "Custom Sizing & Brand Choice",
      desc: "We size systems according to ACCA Manual J standards and offer top brands (Trane, Carrier, Lennox) with SEER2 efficiency ratings up to 22+."
    },
    {
      title: "Flexible Financing Setup",
      desc: "We offer convenient monthly financing packages to fit your home's budget, making system replacement affordable and stress-free."
    },
    {
      title: "Flawless NATE Installation",
      desc: "Our highly trained certified mechanics remove your old system cleanly and install the new HVAC lines, sealing the system for years of peak efficiency."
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
              <span className="text-brand-orange font-extrabold uppercase">Free Estimates</span>
              <span className="text-slate-300">| Complete System Replacements</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Premium AC Installation & HVAC Replacement in Baton Rouge
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Is your aging AC constantly breaking down and raising your utility bills? Upgrade to a modern, high-efficiency cooling system. We offer completely free written quotes, custom load calculations, and convenient financing plans.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="flex gap-2.5 items-start text-slate-200 text-sm">
                <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span>Save up to 30% on monthly electric bills</span>
              </div>
              <div className="flex gap-2.5 items-start text-slate-200 text-sm">
                <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span>Zero-down flexible financing packages</span>
              </div>
              <div className="flex gap-2.5 items-start text-slate-200 text-sm">
                <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span>Includes 10-year manufacturer warranty</span>
              </div>
              <div className="flex gap-2.5 items-start text-slate-200 text-sm">
                <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span>1-year complete installation labor coverage</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                href={BUSINESS_INFO.phoneLink}
                className="inline-flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-heading font-extrabold text-base py-4 px-8 rounded-xl shadow-lg transition-all"
              >
                <Phone className="h-5 w-5 fill-white" />
                <span>Call for Free Quote: {BUSINESS_INFO.phone}</span>
              </a>
              <a
                href="#estimate-section"
                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 font-heading font-bold text-base py-4 px-8 rounded-xl transition-all"
              >
                <span>Book Estimate Online</span>
                <ChevronRight className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Custom compact Contact Form */}
          <div className="lg:col-span-5 w-full text-slate-800">
            <ContactForm initialService="installation" isCompact={true} />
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
              Our Process
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-blue-dark tracking-tight">
              4 Steps to Premium Home Comfort
            </h2>
            <p className="text-slate-500 text-sm">
              We make replacing your old cooling and heating system easy, fast, and completely stress-free.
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
              Book Online
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight">
              Request Your Free Replacement Estimate
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Ready to upgrade your comfort and lower your power bill? Fill out our form below, and our coordinator will confirm your free site calculation.
            </p>
          </div>
          <ContactForm initialService="installation" isCompact={false} />
        </div>
      </section>

      {/* FAQs */}
      <FAQSection />
    </>
  );
}
