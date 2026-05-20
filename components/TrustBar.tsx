import React from "react";
import { ShieldCheck, Award, Star, Clock } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function TrustBar() {
  return (
    <section className="bg-white border-y border-slate-200 py-6 px-4 md:px-8 shadow-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x-0 md:divide-x divide-slate-100">
        
        {/* Rating Trust */}
        <div className="flex flex-col items-center justify-center p-2">
          <div className="flex items-center gap-1.5 text-brand-orange mb-1">
            <Star className="h-6 w-6 fill-brand-orange stroke-[2]" />
            <span className="font-heading font-extrabold text-xl text-brand-blue-dark">{BUSINESS_INFO.rating}★</span>
          </div>
          <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">
            {BUSINESS_INFO.reviewCount}+ Google Reviews
          </span>
        </div>

        {/* Licensing Trust */}
        <div className="flex flex-col items-center justify-center p-2">
          <div className="flex items-center gap-1.5 text-brand-blue mb-1">
            <ShieldCheck className="h-6 w-6 stroke-[2]" />
            <span className="font-heading font-bold text-base text-brand-blue-dark">100% Licensed</span>
          </div>
          <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">
            LA State License & Insured
          </span>
        </div>

        {/* Experience Trust */}
        <div className="flex flex-col items-center justify-center p-2">
          <div className="flex items-center gap-1.5 text-brand-blue mb-1">
            <Award className="h-6 w-6 stroke-[2]" />
            <span className="font-heading font-bold text-base text-brand-blue-dark">NATE Certified</span>
          </div>
          <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">
            Expert Local Techs
          </span>
        </div>

        {/* Availability Trust */}
        <div className="flex flex-col items-center justify-center p-2">
          <div className="flex items-center gap-1.5 text-brand-blue mb-1">
            <Clock className="h-6 w-6 stroke-[2]" />
            <span className="font-heading font-bold text-base text-brand-blue-dark">24/7 Emergency</span>
          </div>
          <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">
            Ready to Help Day & Night
          </span>
        </div>

      </div>
    </section>
  );
}
