"use client";

import React, { useState, useEffect } from "react";

const heroImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80",
    title: "Luxury Worldwide",
    subtitle: "Discover amazing destinations",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80",
    title: "Best Price Guarantee",
    subtitle: "Book with confidence",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80",
    title: "Customer Support",
    subtitle: "We're here to help",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToBooking = () => {
    const element = document.getElementById("booking-form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative h-[300px] md:h-[500px] overflow-hidden no-print">
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={image.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${image.url})`,
              }}
            >
              <div className="absolute inset-0 bg-black/50" />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 text-white">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-7xl font-extralight mb-4 animate-fade-in text-white leading-[1.1]" style={{ letterSpacing: '-0.03em', textShadow: '0 4px 30px rgba(0, 0, 0, 0.4), 0 2px 10px rgba(0, 0, 0, 0.3)' }}>
              {heroImages[currentSlide].title}
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100 font-light" style={{ letterSpacing: '0.08em', textShadow: '0 2px 15px rgba(0, 0, 0, 0.3)', fontWeight: 300 }}>
              {heroImages[currentSlide].subtitle}
            </p>
            <div className="relative inline-block ">
              {/* Pulsing Circles */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute w-full h-full rounded-full bg-blue-400/30 animate-pulse-ring-1"></div>
                <div className="absolute w-full h-full rounded-full bg-blue-400/20 animate-pulse-ring-2"></div>
                <div className="absolute w-full h-full rounded-full bg-blue-400/10 animate-pulse-ring-3"></div>
              </div>
              
              {/* Button */}
              <button
                onClick={scrollToBooking}
                className="relative cursor-pointer bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 md:px-12 md:py-5 rounded-full text-base md:text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-blue-500/50 flex items-center gap-3 group overflow-hidden"
              >
                <span className="relative z-10">Start Booking Now</span>
                <svg
                  className="relative z-10 w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
                {/* Shine effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

   
    </section>
  );
}
