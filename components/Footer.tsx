import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Shield, Wind, Clock } from "lucide-react";
import { BUSINESS_INFO, SERVICES, LOCATIONS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-slate-300 pt-16 pb-8 px-4 md:px-8 border-t-4 border-brand-orange">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Overview */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <div className="bg-brand-blue text-white p-2 rounded-xl flex items-center justify-center">
              <Wind className="h-6 w-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-lg tracking-tight leading-none block">
                DOGGONE GOOD
              </span>
              <span className="text-[9px] font-semibold tracking-[0.25em] text-brand-orange block uppercase">
                Heating & Cooling
              </span>
            </div>
          </Link>
          
          <p className="text-slate-400 text-sm leading-relaxed">
            Baton Rouge's premium heating and cooling experts. From emergency midnight AC repairs to highly efficient system replacements, we deliver transparent pricing and Doggone Good quality.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={BUSINESS_INFO.facebookLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-blue-950 hover:bg-brand-blue hover:text-white transition-all text-slate-300"
              aria-label="Visit our Facebook page"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <a
              href={BUSINESS_INFO.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-blue-950 hover:bg-brand-blue hover:text-white transition-all text-slate-300"
              aria-label="Visit our Instagram profile"
            >
              <svg className="h-5 w-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>

          <div className="text-xs text-slate-500 border-t border-slate-800 pt-4">
            <span className="block font-semibold">{BUSINESS_INFO.license}</span>
            <span className="block mt-1">© {new Date().getFullYear()} Doggone Good Heating & Cooling. All rights reserved.</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="font-heading font-bold text-white text-base tracking-wide uppercase border-b border-blue-900 pb-2">
            Quick Navigation
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                Home Page
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                Our HVAC Services
              </Link>
            </li>
            <li>
              <Link href="/maintenance-plans" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                Preventative Maintenance
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                About the Company
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                Customer Testimonials
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                Request Free Estimate
              </Link>
            </li>
            <li>
              <Link href="/emergency-hvac" className="text-red-400 hover:text-red-300 hover:translate-x-1 transition-all inline-block font-semibold">
                24/7 Emergency AC Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-4">
          <h3 className="font-heading font-bold text-white text-base tracking-wide uppercase border-b border-blue-900 pb-2">
            HVAC Services
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {SERVICES.map((srv) => (
              <li key={srv.id}>
                <Link href={srv.href} className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  {srv.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Areas */}
        <div className="flex flex-col gap-5">
          <h3 className="font-heading font-bold text-white text-base tracking-wide uppercase border-b border-blue-900 pb-2">
            Get in Touch
          </h3>
          <ul className="flex flex-col gap-3.5 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <Phone className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs text-slate-500 font-medium">CALL US 24/7</span>
                <a href={BUSINESS_INFO.phoneLink} className="text-white hover:text-brand-orange font-bold text-base transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs text-slate-500 font-medium">EMAIL US</span>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs text-slate-500 font-medium">SERVICE HEADQUARTERS</span>
                <span>{BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}</span>
              </div>
            </li>
          </ul>

          <div className="border-t border-slate-800 pt-4">
            <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Locations Served
            </span>
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs">
              {LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="bg-blue-950/60 hover:bg-brand-blue hover:text-white px-2 py-1 rounded transition-colors text-slate-400"
                >
                  {loc.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Safety & Compliance Disclaimer */}
      <div className="max-w-7xl mx-auto border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-brand-green" />
          <span>Compliance: OSHA-certified teams, EPA-compliant cooling reagents, Louisiana state-licensed.</span>
        </div>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-slate-400">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-slate-400">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
