"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from "lucide-react";
import { TESTIMONIALS, Testimonial } from "@/lib/constants";

export default function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextSlide = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  // Auto rotation every 6 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const current: Testimonial = TESTIMONIALS[activeIndex];

  return (
    <section className="py-20 px-4 md:px-8 bg-slate-900 text-white overflow-hidden relative">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-5"></div>
      
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center mb-12 flex flex-col gap-3">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            Client Reviews
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
            Loved By Baton Rouge Homeowners
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Read real feedback from homeowners across East Baton Rouge Parish who trust Doggone Good for their home comfort.
          </p>
        </div>

        {/* Carousel Card Container */}
        <div className="relative w-full min-h-[320px] sm:min-h-[260px] bg-slate-950/50 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col justify-between items-center text-center">
          
          {/* Quote floating icon */}
          <div className="absolute top-6 left-8 text-brand-orange/15">
            <Quote className="h-16 w-16 rotate-180 stroke-[1.5]" />
          </div>

          <div className="w-full relative overflow-hidden flex-grow flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="flex flex-col items-center gap-5 w-full"
              >
                {/* 5 Star Block */}
                <div className="flex text-brand-orange gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-brand-orange text-brand-orange" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-200 text-base sm:text-lg italic leading-relaxed max-w-2xl font-medium">
                  "{current.text}"
                </p>

                {/* Reviewer Details */}
                <div className="flex flex-col sm:flex-row items-center gap-2 mt-2">
                  <span className="font-heading font-bold text-white text-base">
                    {current.name}
                  </span>
                  <span className="hidden sm:inline text-slate-500">|</span>
                  <span className="text-brand-orange font-bold text-sm flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" /> Verified Customer
                  </span>
                  <span className="text-slate-500 text-xs sm:text-sm">({current.location})</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-6 mt-8">
            <button
              onClick={prevSlide}
              className="p-2.5 rounded-full bg-slate-800 hover:bg-brand-orange hover:text-white transition-all text-slate-300 focus:outline-none border border-slate-700/50 hover:scale-105"
              aria-label="Previous Review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? "w-6 bg-brand-orange" : "w-2.5 bg-slate-800"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-2.5 rounded-full bg-slate-800 hover:bg-brand-orange hover:text-white transition-all text-slate-300 focus:outline-none border border-slate-700/50 hover:scale-105"
              aria-label="Next Review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

        {/* Aggregate Ratings Callout */}
        <div className="mt-8 text-center text-sm text-slate-400 font-semibold flex flex-col sm:flex-row items-center gap-2">
          <span>Overall customer satisfaction score is <strong>4.9 out of 5 stars</strong>.</span>
          <a
            href="https://maps.google.com/?cid=14923110775140816115"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange hover:underline font-bold"
          >
            Read all 480+ local reviews on Google Maps →
          </a>
        </div>

      </div>
    </section>
  );
}
