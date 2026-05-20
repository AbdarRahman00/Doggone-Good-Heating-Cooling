"use client";

import React, { useState } from "react";
import { Check, Phone, ArrowRight, ShieldCheck, Mail, User } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

interface ContactFormProps {
  initialService?: string;
  isCompact?: boolean;
}

export default function ContactForm({ initialService = "ac-repair", isCompact = false }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: initialService,
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    setIsSubmitting(true);
    // Mock API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form
      setFormData({
        name: "",
        phone: "",
        email: "",
        serviceType: initialService,
        message: ""
      });
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="bg-brand-blue-dark text-white p-8 rounded-2xl text-center border-2 border-brand-green/30 shadow-2xl flex flex-col items-center justify-center gap-4 animate-in zoom-in-95 duration-350 min-h-[350px]">
        <div className="bg-brand-green text-white p-4 rounded-full shadow-lg shadow-green-500/20">
          <Check className="h-10 w-10 stroke-[3]" />
        </div>
        <h3 className="font-heading font-extrabold text-2xl tracking-tight">Estimate Request Received!</h3>
        <p className="text-slate-300 max-w-sm text-sm">
          Thank you! Doggone Good dispatchers are reviewing your details. We usually call you within <strong>15–30 minutes</strong> during emergency standby hours.
        </p>
        <div className="w-full border-t border-blue-900/50 pt-4 mt-2">
          <span className="block text-xs text-slate-400">Need immediate help? Call us now:</span>
          <a href={BUSINESS_INFO.phoneLink} className="text-brand-orange hover:text-white font-extrabold text-xl flex items-center justify-center gap-2 mt-1 transition-colors">
            <Phone className="h-5 w-5 fill-brand-orange text-brand-orange" />
            {BUSINESS_INFO.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden ${isCompact ? "p-5" : "p-8"}`}>
      {!isCompact && (
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange bg-orange-50 px-2.5 py-1 rounded-full uppercase tracking-wider mb-2">
            <ShieldCheck className="h-3.5 w-3.5" /> 100% Satisfaction Guarantee
          </span>
          <h3 className="font-heading font-extrabold text-2xl text-brand-blue-dark tracking-tight">
            Schedule Reliable Service
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Fill out the form below and an expert HVAC technician will reach out directly to coordinate your visit.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Name Input */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            Your Full Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="h-4.5 w-4.5" />
            </div>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50/50 hover:bg-slate-50 transition-all text-sm font-medium"
            />
          </div>
        </div>

        {/* Phone Input */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Phone className="h-4.5 w-4.5" />
            </div>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="e.g. (225) 555-0199"
              value={formData.phone}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50/50 hover:bg-slate-50 transition-all text-sm font-medium"
            />
          </div>
        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Mail className="h-4.5 w-4.5" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g. john@domain.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50/50 hover:bg-slate-50 transition-all text-sm font-medium"
            />
          </div>
        </div>

        {/* Service Selector */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="serviceType" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            HVAC Service Type
          </label>
          <select
            id="serviceType"
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50/50 hover:bg-slate-50 transition-all text-sm font-medium appearance-none relative"
          >
            <option value="ac-repair">Air Conditioning Repair</option>
            <option value="installation">New AC & Heating Installation</option>
            <option value="heating-repair">Heating & Furnace Repair</option>
            <option value="maintenance">Preventative Tune-Up</option>
            <option value="emergency-hvac">24/7 Emergency Service</option>
          </select>
        </div>

        {/* Message / Comments */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            Briefly describe the issue
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="e.g. AC blowing warm air / Furnace won't start..."
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50/50 hover:bg-slate-50 transition-all text-sm font-medium resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark active:scale-[0.98] text-white py-3.5 px-4 rounded-xl font-heading font-extrabold text-sm uppercase tracking-wider transition-all shadow-lg shadow-orange-500/25 disabled:bg-slate-400 disabled:shadow-none disabled:cursor-not-allowed mt-2"
        >
          {isSubmitting ? (
            <span>Sending Request...</span>
          ) : (
            <>
              <span>Get Free Estimate</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
