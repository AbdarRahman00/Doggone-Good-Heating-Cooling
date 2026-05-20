"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, ShieldAlert, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA bar only after scrolling down 200px
      setIsVisible(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md shadow-[0_-8px_30px_rgb(0,0,0,0.12)] border-t border-slate-200 p-3 flex gap-3 animate-in slide-in-from-bottom duration-300">
      {/* 24/7 Emergency CTA */}
      <Link
        href="/emergency-hvac"
        className="flex-1 flex items-center justify-center gap-1.5 bg-red-600 active:bg-red-700 text-white font-heading font-extrabold text-xs py-3 px-2 rounded-xl uppercase tracking-wider text-center"
      >
        <ShieldAlert className="h-4.5 w-4.5 animate-pulse" />
        <span>Emergency Service</span>
      </Link>

      {/* Direct Call CTA */}
      <a
        href={BUSINESS_INFO.phoneLink}
        className="flex-1 flex items-center justify-center gap-1.5 bg-brand-orange active:bg-brand-orange-dark text-white font-heading font-extrabold text-xs py-3 px-2 rounded-xl uppercase tracking-wider text-center shadow-lg shadow-orange-500/20"
      >
        <Phone className="h-4.5 w-4.5 fill-white" />
        <span>Call Now</span>
      </a>
    </div>
  );
}
