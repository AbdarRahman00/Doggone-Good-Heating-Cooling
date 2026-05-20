"use client";

import React, { useState } from "react";
import { Star, CheckCircle2, MessageSquare, Plus, Check } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import { BUSINESS_INFO, TESTIMONIALS } from "@/lib/constants";

export default function ReviewsPage() {
  const [reviewsList, setReviewsList] = useState(TESTIMONIALS);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", location: "Baton Rouge, LA", text: "", rating: 5 });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;
    
    // Prepend to list
    setReviewsList((prev) => [
      {
        name: newReview.name,
        location: newReview.location,
        rating: newReview.rating,
        text: newReview.text,
        date: "Just now"
      },
      ...prev
    ]);

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setShowForm(false);
      setNewReview({ name: "", location: "Baton Rouge, LA", text: "", rating: 5 });
    }, 1500);
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-blue-dark text-white py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">
            Testimonials
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
            Customer Reviews & Ratings
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            See what your Baton Rouge neighbors say about Doggone Good Heating & Cooling. We maintain a 4.9★ rating based on NATE-certified service.
          </p>
        </div>
      </section>

      {/* Trust bar */}
      <TrustBar />

      {/* Content grid */}
      <section className="py-20 px-4 md:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          
          {/* Action Row */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-12">
            <div>
              <h2 className="font-heading font-extrabold text-2xl text-brand-blue-dark tracking-tight">
                Verified Reviews ({reviewsList.length})
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm">
                Showing real feedback from East Baton Rouge parish clients.
              </p>
            </div>
            
            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-1.5 bg-brand-orange hover:bg-brand-orange-dark text-white font-heading font-extrabold text-sm py-3 px-6 rounded-xl transition-all shadow-md shadow-orange-500/10"
            >
              <Plus className="h-4.5 w-4.5" />
              <span>Leave a Review</span>
            </button>
          </div>

          {/* Form Modal Box */}
          {showForm && (
            <div className="max-w-xl mx-auto bg-white border border-slate-200 shadow-xl rounded-2xl p-6 sm:p-8 mb-12 animate-in zoom-in-95 duration-200">
              <h3 className="font-heading font-extrabold text-xl text-brand-blue-dark mb-4">
                Share Your Doggone Good Experience!
              </h3>
              
              {isSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-brand-green-dark p-6 rounded-xl text-center flex flex-col items-center gap-3">
                  <Check className="h-10 w-10 text-white bg-brand-green p-2 rounded-full" />
                  <span className="font-bold text-lg">Thank You!</span>
                  <span className="text-sm">Your review has been successfully submitted.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Your Name</label>
                      <input
                        type="text"
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g. Brandon M."
                        className="border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Location</label>
                      <input
                        type="text"
                        required
                        value={newReview.location}
                        onChange={(e) => setNewReview((prev) => ({ ...prev, location: e.target.value }))}
                        className="border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Star Rating</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview((prev) => ({ ...prev, rating: parseInt(e.target.value) }))}
                      className="border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
                    >
                      <option value="5">★★★★★ (5 Stars)</option>
                      <option value="4">★★★★☆ (4 Stars)</option>
                      <option value="3">★★★☆☆ (3 Stars)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Review Description</label>
                    <textarea
                      required
                      rows={3}
                      value={newReview.text}
                      onChange={(e) => setNewReview((prev) => ({ ...prev, text: e.target.value }))}
                      placeholder="e.g. Arrived within an hour, fixed the AC fast, very polite..."
                      className="border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/15 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-brand-blue hover:bg-brand-blue-dark text-white font-heading font-bold text-sm py-3 px-5 rounded-lg transition-all text-center mt-2"
                  >
                    Submit Review Details
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Testimonials List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviewsList.map((rev, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex justify-between items-center gap-2 mb-4">
                    <div className="flex text-brand-orange gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="h-4.5 w-4.5 fill-brand-orange text-brand-orange" />
                      ))}
                    </div>
                    <span className="text-slate-400 text-xs font-semibold">{rev.date}</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic mb-6">
                    "{rev.text}"
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div>
                    <span className="font-heading font-extrabold text-slate-800 text-sm block">
                      {rev.name}
                    </span>
                    <span className="text-slate-400 text-[11px] block">{rev.location}</span>
                  </div>
                  <span className="text-brand-orange font-bold text-[10px] sm:text-xs uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-orange" /> Verified Client
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
