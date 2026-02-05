"use client";

import React from "react";
import { BookingProvider } from "@/context/BookingContext";
import Header from "@/components/layout/Header";
import Hero from "@/components/hero/Hero";
import BookingWizard from "@/components/booking/BookingWizard";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <BookingProvider>
      <div className="min-h-screen relative">
        {/* Background Image with Blur and White Overlay */}
        <div 
          className="fixed inset-0 z-0 no-print"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1551632811-561732d1e306?w=1920&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            filter: "blur(4px)",
            transform: "scale(1.1)", // Scale up to prevent blur edges
          }}
        />
        {/* White Overlay */}
        <div className="fixed inset-0 z-0 bg-white/70 no-print" />
        
        {/* Content */}
        <div className="relative z-10">
          <Header />
          <Hero />
          
          {/* Booking Form Section */}
          <section id="booking-form" className="py-16">
            <BookingWizard />
          </section>

          <Footer />
        </div>
      </div>
    </BookingProvider>
  );
}
