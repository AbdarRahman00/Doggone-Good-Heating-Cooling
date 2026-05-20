import React from "react";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import EmergencyCallout from "@/components/EmergencyCallout";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import FAQSection from "@/components/FAQSection";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      {/* 1. Hero fold with lead-generation form */}
      <Hero />
      
      {/* 2. Certification and core trust details */}
      <TrustBar />
      
      {/* 3. Grid representation of services */}
      <ServicesGrid />
      
      {/* 4. Company guarantees & value indicators */}
      <WhyChooseUs />
      
      {/* 5. Urgent Emergency 24/7 Action block */}
      <EmergencyCallout />
      
      {/* 6. Testimonial carousel */}
      <ReviewsCarousel />
      
      {/* 7. Zipcode listings and Google Maps */}
      <ServiceAreaMap />
      
      {/* 8. Frequently Asked Questions with schemas */}
      <FAQSection />

      {/* 9. Standalone Inline Contact form anchoring at the bottom */}
      <section className="py-20 px-4 md:px-8 bg-slate-100" id="contact">
        <div className="max-w-xl mx-auto flex flex-col gap-6">
          <div className="text-center mb-2 flex flex-col gap-2">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
              Get Started
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-brand-blue-dark tracking-tight leading-tight">
              Request Your Free Estimate Today
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Ready to upgrade your comfort? Fill out our secure form below and we will contact you immediately.
            </p>
          </div>
          <ContactForm isCompact={false} />
        </div>
      </section>
    </>
  );
}
