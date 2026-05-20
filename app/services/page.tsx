import React from "react";
import ServicesGrid from "@/components/ServicesGrid";
import TrustBar from "@/components/TrustBar";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "Professional HVAC Services Baton Rouge | Doggone Good",
  description: "Explore our range of premium heating & cooling services. AC repair, system replacements, furnace diagnostics, and preventative maintenance in Baton Rouge.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-blue-dark text-white py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            What We Offer
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
            Heating & Cooling Services in Baton Rouge
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            From emergency repairs to energy-efficient system replacements, our NATE-certified technicians deliver premium comfort diagnostics and flat-rate honest pricing.
          </p>
        </div>
      </section>

      {/* Trust bar */}
      <TrustBar />

      {/* Interactive Grid */}
      <ServicesGrid />

      {/* Trust block explaining NATE certification */}
      <section className="py-20 px-4 md:px-8 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto flex flex-col gap-6 text-center">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight leading-tight">
            Our Commitment to Technical Excellence
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Every HVAC technician on our staff undergoes rigid, hands-on mechanical screening and carries NATE (North American Technician Excellence) certification. NATE-certified specialists represent the top tier of home comfort service providers, meaning your system will be diagnosed accurately, repaired permanently, and installed to meet or exceed local Baton Rouge building codes.
          </p>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Additionally, we are fully EPA-compliant, certified to handle state-regulated eco-friendly cooling reagents, and carry complete liability insurance to guarantee absolute safety and satisfaction inside your home.
          </p>
        </div>
      </section>
    </>
  );
}
