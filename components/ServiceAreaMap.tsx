"use client";

import React, { useState } from "react";
import { MapPin, CheckCircle, ChevronDown, ChevronUp, Navigation } from "lucide-react";
import { LOCATIONS, LocationInfo } from "@/lib/constants";

export default function ServiceAreaMap() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 px-4 md:px-8 bg-white" id="service-areas">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            Where We Work
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-blue-dark tracking-tight leading-tight">
            Proudly Serving Greater Baton Rouge
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            Need emergency repairs or a new installation? We service home and business owners across East Baton Rouge and surrounding parishes. Check our coverage details below.
          </p>
        </div>

        {/* Map and Service details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Expandable Zip Codes List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="font-heading font-extrabold text-xl text-brand-blue-dark mb-2 flex items-center gap-2">
              <Navigation className="h-5.5 w-5.5 text-brand-orange" />
              Service Areas & Zip Codes
            </h3>
            
            <div className="flex flex-col gap-4">
              {LOCATIONS.map((loc: LocationInfo, idx: number) => {
                const isExpanded = expandedIndex === idx;
                
                return (
                  <div
                    key={loc.slug}
                    className={`border rounded-2xl transition-all duration-300 ${
                      isExpanded
                        ? "border-brand-blue bg-blue-50/20 shadow-md"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    {/* Collapsible Header */}
                    <button
                      onClick={() => toggleExpand(idx)}
                      className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl ${isExpanded ? "bg-brand-blue text-white" : "bg-slate-100 text-slate-500"}`}>
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-heading font-extrabold text-lg text-brand-blue-dark block">
                            {loc.city}, LA
                          </span>
                          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mt-0.5">
                            {loc.zipcodes.length} Zip Codes Served
                          </span>
                        </div>
                      </div>
                      {isExpanded ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
                    </button>

                    {/* Expandable Body */}
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 border-t border-slate-100 animate-in fade-in duration-200">
                        <p className="text-slate-600 text-sm leading-relaxed mb-4">
                          {loc.description}
                        </p>
                        
                        <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
                          Active Dispatch Zipcodes:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {loc.zipcodes.map((zip) => (
                            <span
                              key={zip}
                              className="bg-white border border-slate-200 text-slate-700 text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-sm"
                            >
                              {zip}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 text-brand-green font-bold text-xs mt-4">
                          <CheckCircle className="h-4 w-4 shrink-0" />
                          <span>Same-Day Diagnostic Visits Available</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Google Maps Iframe Embed */}
          <div className="lg:col-span-7 min-h-[380px] rounded-3xl overflow-hidden border border-slate-200 shadow-xl relative bg-slate-100 flex items-stretch">
            {/* Standard embedded Map centering Baton Rouge and surrounding cities */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110034.42250150937!2d-91.19632832813133!3d30.451515152285227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8624be9bf05bc7e7%3A0xcf3db6cf47f201d3!2sBaton%20Rouge%2C%20LA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Doggone Good Heating & Cooling Service Area"
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
}
