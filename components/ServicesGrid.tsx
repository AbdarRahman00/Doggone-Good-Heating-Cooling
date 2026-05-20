"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { SERVICES, ServiceItem } from "@/lib/constants";

// Dynamic Icon Renderer
function ServiceIcon({ iconName, className }: { iconName: string; className: string }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[iconName];
  if (!IconComponent) return <Icons.Wind className={className} />;
  return <IconComponent className={className} />;
}

export default function ServicesGrid() {
  return (
    <section className="py-20 px-4 md:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            What We Do
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-blue-dark tracking-tight leading-tight">
            Premium Heating & Cooling Services in Baton Rouge
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            Our expert technicians are NATE-certified, EPA-compliant, and fully equipped to service all major cooling, heating, and air quality system makes and models.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv: ServiceItem, index: number) => {
            const isEmergency = srv.id === "emergency-hvac";
            
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`relative flex flex-col justify-between bg-white rounded-2xl border p-8 shadow-sm hover:shadow-xl transition-all duration-300 ${
                  isEmergency
                    ? "border-red-200 ring-2 ring-red-500/10 shadow-red-500/5 bg-gradient-to-b from-white to-red-50/20"
                    : "border-slate-200"
                }`}
              >
                <div>
                  {/* Icon Block */}
                  <div className={`inline-flex items-center justify-center p-3.5 rounded-xl shadow-md mb-6 ${
                    isEmergency
                      ? "bg-red-100 text-red-600 shadow-red-500/10"
                      : "bg-blue-50 text-brand-blue shadow-blue-500/10"
                  }`}>
                    <ServiceIcon iconName={srv.iconName} className="h-6 w-6 stroke-[2.2]" />
                  </div>

                  {/* Title & Badge */}
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-heading font-extrabold text-xl text-brand-blue-dark">
                      {srv.title}
                    </h3>
                    {isEmergency && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-600 uppercase tracking-wider animate-pulse">
                        24/7 Call
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {srv.shortDesc}
                  </p>
                </div>

                {/* Card CTA */}
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <Link
                    href={srv.href}
                    className={`font-heading font-bold text-sm inline-flex items-center gap-1.5 transition-colors ${
                      isEmergency
                        ? "text-red-600 hover:text-red-700"
                        : "text-brand-blue hover:text-brand-orange"
                    }`}
                  >
                    <span>View Service details</span>
                    <Icons.ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global Action CTA below grid */}
        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm">
            Not sure what type of service you need?{" "}
            <Link href="/contact" className="text-brand-orange hover:text-brand-orange-dark font-bold underline">
              Get a free consultation
            </Link>{" "}
            or call us at{" "}
            <a href="tel:2252633644" className="text-brand-blue font-bold hover:underline">
              (225) 263-3644
            </a>.
          </p>
        </div>

      </div>
    </section>
  );
}
