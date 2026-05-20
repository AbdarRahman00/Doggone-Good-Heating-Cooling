"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, Wind, ShieldAlert, Award, ChevronDown, Flame, Cpu, Thermometer } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner - Emergency & Trust Info */}
      <div className="bg-brand-blue-dark text-white py-2 px-4 text-xs md:text-sm font-medium border-b border-blue-900/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-green"></span>
            </span>
            <span className="tracking-wide">
              Emergency Crews Active in Baton Rouge Area
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <span className="hidden md:inline-flex items-center gap-1">
              <Award className="h-4 w-4 text-brand-orange" /> Licensed & Insured
            </span>
            <span className="flex items-center gap-1 text-white">
              <span className="text-brand-orange font-bold">★ 4.9 Rating</span> (480+ Reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full py-4 px-4 md:px-8 border-b transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-slate-200 py-3"
            : "bg-white border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo / Brand Name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-brand-blue-dark focus:outline-none"
          >
            <div className="bg-brand-blue text-white p-2 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              {/* Custom Dog/Wind logo icon */}
              <Wind className="h-6 w-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight leading-none block">
                DOGGONE GOOD
              </span>
              <span className="text-[10px] font-semibold tracking-[0.25em] text-brand-orange block uppercase">
                Heating & Cooling
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 font-medium text-slate-600">
            <Link
              href="/"
              className="hover:text-brand-blue transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-blue after:transition-all hover:after:w-full"
            >
              Home
            </Link>
            
            {/* Services Dropdown */}
            <div 
              className="relative py-1"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1 hover:text-brand-blue font-medium transition-colors relative py-1 group focus:outline-none"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
              >
                <span>Services</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 group-hover:text-brand-blue ${isDropdownOpen ? "rotate-180 text-brand-blue" : "text-slate-400"}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-80 bg-white border border-slate-100 shadow-2xl rounded-2xl p-4 mt-2 flex flex-col gap-1.5 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <Link
                    href="/services"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-blue transition-all group"
                  >
                    <div className="bg-slate-100 text-slate-500 group-hover:bg-brand-blue/10 group-hover:text-brand-blue p-2 rounded-lg transition-colors">
                      <ChevronDown className="h-4 w-4 rotate-90" />
                    </div>
                    <div>
                      <span className="font-heading font-extrabold text-sm block">Services Overview</span>
                      <span className="text-[10px] text-slate-400 block font-normal">Browse all HVAC care options</span>
                    </div>
                  </Link>

                  <div className="h-[1px] bg-slate-100 my-1"></div>

                  <Link
                    href="/services/ac-repair"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-blue transition-all group"
                  >
                    <div className="bg-brand-blue/5 text-brand-blue group-hover:bg-brand-blue/10 p-2 rounded-lg transition-colors">
                      <Wind className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-heading font-extrabold text-sm block">AC Repair</span>
                      <span className="text-[10px] text-slate-400 block font-normal">Fast, same-day cooling diagnostics</span>
                    </div>
                  </Link>

                  <Link
                    href="/services/installation"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-blue transition-all group"
                  >
                    <div className="bg-brand-orange/5 text-brand-orange group-hover:bg-brand-orange/10 p-2 rounded-lg transition-colors">
                      <Cpu className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-heading font-extrabold text-sm block">AC Installation</span>
                      <span className="text-[10px] text-slate-400 block font-normal">Free estimates & finance options</span>
                    </div>
                  </Link>

                  <Link
                    href="/services/heating-repair"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-blue transition-all group"
                  >
                    <div className="bg-red-50 text-red-550 group-hover:bg-red-100 p-2 rounded-lg transition-colors">
                      <Flame className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-heading font-extrabold text-sm block">Heating Repair</span>
                      <span className="text-[10px] text-slate-400 block font-normal">Furnace troubleshooting & heating repairs</span>
                    </div>
                  </Link>

                  <Link
                    href="/services/furnace-services"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-blue transition-all group"
                  >
                    <div className="bg-amber-50 text-amber-650 group-hover:bg-amber-100 p-2 rounded-lg transition-colors">
                      <Thermometer className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-heading font-extrabold text-sm block">Furnace Services</span>
                      <span className="text-[10px] text-slate-400 block font-normal">Safety tune-ups & heat exchanger checks</span>
                    </div>
                  </Link>
                </div>
              )}
            </div>
            <Link
              href="/maintenance-plans"
              className="hover:text-brand-blue transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-blue after:transition-all hover:after:w-full"
            >
              Maintenance Plan
            </Link>
            <Link
              href="/about"
              className="hover:text-brand-blue transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-blue after:transition-all hover:after:w-full"
            >
              About Us
            </Link>
            <Link
              href="/reviews"
              className="hover:text-brand-blue transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-blue after:transition-all hover:after:w-full"
            >
              Reviews
            </Link>
            <Link
              href="/contact"
              className="hover:text-brand-blue transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-blue after:transition-all hover:after:w-full"
            >
              Contact
            </Link>
          </div>

          {/* Right Call & Booking actions */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/emergency-hvac"
              className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 hover:bg-red-100 transition-colors px-3 py-1.5 rounded-lg text-xs font-bold border border-red-200 uppercase tracking-wider"
            >
              <ShieldAlert className="h-4 w-4" /> 24/7 Dispatch
            </Link>
            <a
              href={BUSINESS_INFO.phoneLink}
              className="flex items-center gap-2 bg-brand-orange text-white hover:bg-brand-orange-dark transition-all px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 fill-white" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-800 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Collapsible Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-[calc(100%)] left-0 w-full bg-white shadow-xl border-b border-slate-200 z-50 p-6 flex flex-col gap-5 animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="flex flex-col gap-4 font-heading font-semibold text-slate-700 text-lg">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="hover:text-brand-blue transition-colors py-2 border-b border-slate-50"
            >
              Home
            </Link>
            
            {/* Mobile Services Accordion */}
            <div className="border-b border-slate-50">
              <button
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className="w-full flex items-center justify-between text-left hover:text-brand-blue transition-colors py-2 font-heading font-semibold text-slate-700 text-lg focus:outline-none"
              >
                <span>Services</span>
                <ChevronDown className={`h-5 w-5 transition-transform duration-300 text-slate-400 ${isMobileServicesOpen ? "rotate-180 text-brand-blue" : ""}`} />
              </button>
              
              {isMobileServicesOpen && (
                <div className="flex flex-col gap-1 pl-4 py-2 mt-1 bg-slate-50 rounded-xl border border-slate-100/50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <Link
                    href="/services"
                    onClick={() => {
                      setIsOpen(false);
                      setIsMobileServicesOpen(false);
                    }}
                    className="text-slate-650 hover:text-brand-blue text-sm py-2 font-semibold transition-colors flex items-center gap-2"
                  >
                    <span>➔ Overview</span>
                  </Link>
                  <Link
                    href="/services/ac-repair"
                    onClick={() => {
                      setIsOpen(false);
                      setIsMobileServicesOpen(false);
                    }}
                    className="text-slate-650 hover:text-brand-blue text-sm py-2 font-semibold transition-colors flex items-center gap-2"
                  >
                    <span>➔ AC Repair</span>
                  </Link>
                  <Link
                    href="/services/installation"
                    onClick={() => {
                      setIsOpen(false);
                      setIsMobileServicesOpen(false);
                    }}
                    className="text-slate-650 hover:text-brand-blue text-sm py-2 font-semibold transition-colors flex items-center gap-2"
                  >
                    <span>➔ AC Installation</span>
                  </Link>
                  <Link
                    href="/services/heating-repair"
                    onClick={() => {
                      setIsOpen(false);
                      setIsMobileServicesOpen(false);
                    }}
                    className="text-slate-650 hover:text-brand-blue text-sm py-2 font-semibold transition-colors flex items-center gap-2"
                  >
                    <span>➔ Heating Repair</span>
                  </Link>
                  <Link
                    href="/services/furnace-services"
                    onClick={() => {
                      setIsOpen(false);
                      setIsMobileServicesOpen(false);
                    }}
                    className="text-slate-650 hover:text-brand-blue text-sm py-2 font-semibold transition-colors flex items-center gap-2"
                  >
                    <span>➔ Furnace Services</span>
                  </Link>
                </div>
              )}
            </div>
            <Link
              href="/maintenance-plans"
              onClick={() => setIsOpen(false)}
              className="hover:text-brand-blue transition-colors py-2 border-b border-slate-50"
            >
              Maintenance Plan
            </Link>
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="hover:text-brand-blue transition-colors py-2 border-b border-slate-50"
            >
              About Us
            </Link>
            <Link
              href="/reviews"
              onClick={() => setIsOpen(false)}
              className="hover:text-brand-blue transition-colors py-2 border-b border-slate-50"
            >
              Customer Reviews
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="hover:text-brand-blue transition-colors py-2"
            >
              Contact Us
            </Link>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <Link
              href="/emergency-hvac"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl uppercase tracking-wider text-sm shadow-md"
            >
              <ShieldAlert className="h-5 w-5" /> 24/7 Emergency Dispatch
            </Link>
            <a
              href={BUSINESS_INFO.phoneLink}
              className="flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 rounded-xl text-lg shadow-lg shadow-orange-500/20"
            >
              <Phone className="h-5 w-5 fill-white" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
