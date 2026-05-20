import React from "react";
import Link from "next/link";
import { Phone, ShieldCheck, Star, Users, CheckCircle, Award } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "About Our Baton Rouge HVAC Company | Doggone Good",
  description: "Learn more about Doggone Good Heating & Cooling. We are Baton Rouge's family-owned, 4.9★ rated HVAC specialists offering fast AC repair and heater maintenance.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-blue-dark text-white py-16 px-4 md:px-8 relative">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            Our Story
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
            About Doggone Good Heating & Cooling
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Providing East Baton Rouge and surrounding parishes with honest, fast, and highly professional heating and air conditioning services.
          </p>
        </div>
      </section>

      {/* Trust bar */}
      <TrustBar />

      {/* Narrative grid details */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Mission & Story */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-xs font-extrabold text-brand-orange uppercase tracking-wider">
              Family-Owned & Customer-Focused
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-blue-dark tracking-tight leading-tight">
              Baton Rouge's Trusted Comfort Partners
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              At <strong>Doggone Good Heating & Cooling</strong>, we believe that high-quality HVAC service shouldn't come with high-pressure sales tactics or hidden charges. We started this business in Baton Rouge with a simple mission: to treat our clients like family and deliver work that stands the test of time.
            </p>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Whether your AC breaks down in the middle of a hot summer night, or you need a complete system replacement with flexible financing, our team is equipped to handle it. All of our technicians are NATE-certified, background-checked, and regularly trained on the latest energy-efficient heat pump and air conditioner models.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span className="text-slate-700 text-xs sm:text-sm font-semibold">LA State HVAC License #62194</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span className="text-slate-700 text-xs sm:text-sm font-semibold">100% Licensed & Fully Insured</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span className="text-slate-700 text-xs sm:text-sm font-semibold">Trane, Carrier, Lennox Experts</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <CheckCircle className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                <span className="text-slate-700 text-xs sm:text-sm font-semibold">Diagnostic Fees Applied to Repairs</span>
              </div>
            </div>
          </div>

          {/* Right Column: Key Value blocks */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            
            {/* Value block 1 */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <div className="bg-brand-blue text-white p-3 rounded-xl shrink-0">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-base text-brand-blue-dark mb-1">Customer First Philosophy</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  We focus on diagnosing the real issue instead of pushing complex system replacements. If it's a simple wire, we fix the wire.
                </p>
              </div>
            </div>

            {/* Value block 2 */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <div className="bg-brand-blue text-white p-3 rounded-xl shrink-0">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-base text-brand-blue-dark mb-1">NATE-Certified Standards</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  Our team meets the trade's highest technical certifications, ensuring your system is installed and repaired correctly the first time.
                </p>
              </div>
            </div>

            {/* Value block 3 */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <div className="bg-brand-blue text-white p-3 rounded-xl shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-base text-brand-blue-dark mb-1">100% Satisfaction Warranty</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  We stand by our craft. If a repair fails within the guaranteed period, we return and fix it immediately at no cost.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 px-4 md:px-8 bg-slate-900 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 relative">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight max-w-xl">
            Experience the Doggone Good Standard Today
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Need diagnostic repair, regular maintenance checkups, or a free quote for a brand new system? Call or submit an online request now!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href={BUSINESS_INFO.phoneLink}
              className="flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-heading font-extrabold text-base py-3.5 px-7 rounded-xl shadow-lg transition-all"
            >
              <Phone className="h-5 w-5 fill-white" />
              <span>Call Us: {BUSINESS_INFO.phone}</span>
            </a>
            <Link
              href="/contact"
              className="flex items-center justify-center bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white font-heading font-bold text-base py-3.5 px-7 rounded-xl transition-all"
            >
              Request Online Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
