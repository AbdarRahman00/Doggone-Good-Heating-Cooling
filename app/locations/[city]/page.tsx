import React from "react";
import { notFound } from "next/navigation";
import { MapPin, Phone, ShieldCheck, Clock, CheckCircle2, ChevronRight, Navigation } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import FAQSection from "@/components/FAQSection";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO, LOCATIONS, SERVICES } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ city: string }>;
}

// Generate static routes for Baton Rouge, Denham Springs, Zachary at build-time
export async function generateStaticParams() {
  return LOCATIONS.map((loc) => ({
    city: loc.slug
  }));
}

// Dynamic SEO metadata builder
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const location = LOCATIONS.find((loc) => loc.slug === city);
  
  if (!location) {
    return {};
  }

  return generateLocalSEO({
    title: `Top-Rated HVAC & AC Repair in ${location.city}, LA | Doggone Good`,
    description: `Need cooling or heating service in ${location.city}? Doggone Good Heating & Cooling offers NATE-certified AC repairs, system replacements, and 24/7 emergency dispatch.`,
    path: `/locations/${location.slug}`,
    keywords: [
      `AC repair ${location.city}`,
      `HVAC ${location.city} LA`,
      `heating repair ${location.city}`,
      `furnace installation ${location.city}`,
      `emergency HVAC ${location.city}`
    ]
  });
}

export default async function LocationPage({ params }: PageProps) {
  const { city } = await params;
  const location = LOCATIONS.find((loc) => loc.slug === city);

  if (!location) {
    notFound();
  }

  return (
    <>
      {/* Location Custom Hero Fold */}
      <section className="relative overflow-hidden bg-slate-900 text-white pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25"></div>
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-blue/30 rounded-full blur-[100px] pointer-events-none -mr-20 -mt-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Local targeting text */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="self-start inline-flex items-center gap-2 bg-brand-blue/50 backdrop-blur-sm border border-brand-blue-dark/50 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide">
              <MapPin className="h-4 w-4 text-brand-orange animate-bounce" />
              <span className="text-brand-orange font-extrabold uppercase">{location.city}, LA</span>
              <span className="text-slate-300">| Local Technicians On Standby</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Fast, Dependable HVAC & AC Repair in {location.city}, LA
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {location.description} We offer NATE-certified cooling repairs, expert winter heating tune-ups, and energy-efficient system replacements with flat-rate transparent billing.
            </p>

            <div className="flex flex-col gap-3 font-semibold text-sm text-slate-200 mt-2">
              <div className="flex gap-2.5 items-start">
                <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span>Diagnostics dispatched directly to your {location.city} home</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span>NATE-certified local field professionals</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span>24/7 Emergency response teams active</span>
              </div>
            </div>

            {/* Local zip code tag array */}
            <div className="border-t border-slate-800/80 pt-4 mt-2">
              <span className="block text-xs text-slate-400 font-bold uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <Navigation className="h-4 w-4 text-slate-500" /> Active Service Zip Codes:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {location.zipcodes.map((zip) => (
                  <span
                    key={zip}
                    className="bg-slate-800/80 text-slate-200 text-xs font-semibold px-2.5 py-1 rounded-md"
                  >
                    {zip}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <a
                href={BUSINESS_INFO.phoneLink}
                className="btn-pulse inline-flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-heading font-extrabold text-base py-4 px-8 rounded-xl shadow-lg transition-all"
              >
                <Phone className="h-5 w-5 fill-white" />
                <span>Call {location.city} Techs: {BUSINESS_INFO.phone}</span>
              </a>
              <a
                href="#estimate-section"
                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 font-heading font-bold text-base py-4 px-8 rounded-xl transition-all"
              >
                <span>Request Local Estimate</span>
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

      {/* Trust validation bar */}
      <TrustBar />

      {/* Narrative grid process steps */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight">
            Why {location.city} Families Choose Doggone Good
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            HVAC systems in {location.city} face severe strain due to deep Southern humidity and summer heat spikes. An undersized or poorly maintained AC will run constantly, driving up power bills and wearing down mechanical coils.
          </p>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Our local technicians specialize in diagnosing cooling loops, recharging eco-friendly refrigerants, and repairing or replacing aged systems to withstand intense Louisiana conditions. We carry out detailed Manual J sizing load calculations for all new replacements, ensuring your new unit runs cleanly and efficiently for decades.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-slate-100 pt-8 mt-4 text-slate-800">
            <div>
              <span className="font-heading font-extrabold text-lg block mb-1">Local Rapid Dispatch</span>
              <span className="text-slate-500 text-sm leading-relaxed block">
                Since we have technicians active in the {location.city} community, we usually get a diagnostic truck to your door within 1 to 2 hours of your call.
              </span>
            </div>
            <div>
              <span className="font-heading font-extrabold text-lg block mb-1">Transparent Flat Rates</span>
              <span className="text-slate-500 text-sm leading-relaxed block">
                We never charge by the hour or include hidden after-hours fees. You approve a written diagnostic repair quote before we start.
              </span>
            </div>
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
              Request Service in {location.city}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Ready to restore your home's comfort? Fill out our form below, and our coordinator will confirm your local technician visit.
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
