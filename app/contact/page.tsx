import React from "react";
import { Phone, Mail, MapPin, Clock, Calendar, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO } from "@/lib/constants";
import { generateLocalSEO } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateLocalSEO({
  title: "Contact Us & Request Estimate | Doggone Good Heating & Cooling",
  description: "Contact our Baton Rouge HVAC dispatchers. Schedule free system replacement estimates, AC repairs, or furnace tune-ups. Available 24/7.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-blue-dark text-white py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            Get In Touch
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
            Contact Doggone Good Heating & Cooling
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Have questions or need to book an HVAC expert? Speak to a live dispatcher or request your service estimate online below.
          </p>
        </div>
      </section>

      {/* Trust validation bar */}
      <TrustBar />

      {/* Grid section */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Details & Embedded Map */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="font-heading font-extrabold text-2xl text-brand-blue-dark tracking-tight leading-tight">
                Our Dispatch Office
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                We coordinate all cooling, heating, and preventive maintenance technicians from our centralized local Baton Rouge dispatch headquarters.
              </p>
            </div>

            {/* Direct Information List */}
            <div className="flex flex-col gap-5 border-t border-slate-100 pt-6">
              
              <div className="flex items-start gap-4">
                <div className="bg-blue-50 text-brand-blue p-3 rounded-xl">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Call Us 24/7</span>
                  <a href={BUSINESS_INFO.phoneLink} className="text-brand-blue hover:text-brand-orange font-heading font-black text-xl transition-colors">
                    {BUSINESS_INFO.phone}
                  </a>
                  <span className="block text-slate-400 text-xs mt-0.5">Emergency lines open 24 hours, including holidays.</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-50 text-brand-blue p-3 rounded-xl">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Email Support</span>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="text-brand-blue-dark hover:text-brand-orange font-semibold text-base transition-colors">
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-50 text-brand-blue p-3 rounded-xl">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Business Hours</span>
                  <span className="text-slate-700 font-bold text-sm block">Standby Diagnostics: 24/7 Available</span>
                  <span className="text-slate-500 text-xs block">Regular Hours: Mon - Fri: 8:00 AM - 5:00 PM</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-50 text-brand-blue p-3 rounded-xl">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Service Center</span>
                  <span className="text-slate-700 font-semibold text-sm">
                    {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}
                  </span>
                </div>
              </div>

            </div>

            {/* Embed Map */}
            <div className="w-full h-[250px] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110034.42250150937!2d-91.19632832813133!3d30.451515152285227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8624be9bf05bc7e7%3A0xcf3db6cf47f201d3!2sBaton%20Rouge%2C%20LA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Baton Rouge Map"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7 w-full">
            <ContactForm isCompact={false} />
          </div>

        </div>
      </section>
    </>
  );
}
