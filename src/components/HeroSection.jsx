import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    title: "US Visa Slot Snatcher v3 • India 2025–2026",
    subtitle:
      "Ultra-fast 1.8s auto-booking UI concept with real-time monitoring and multi-account dashboard.",
    image: "21.webp",
    button: { label: "View Demo", link: "/demo" },
    highlight: "1.8 Second Booking Concept",
  },
  {
    id: 2,
    title: "Smart City Priority Engine",
    subtitle:
      "Automatically targets Mumbai → Delhi → Hyderabad → Chennai → Kolkata based on your rules.",
    image: "us-student-visa-november11.webp",
    button: { label: "Explore Features", link: "/features" },
    highlight: "AI-based Scan Logic",
  },
  {
    id: 3,
    title: "Multi-Account Visa Monitoring",
    subtitle:
      "Monitor up to 50 profiles at once with real-time status, slot detection, and instant alerts.",
    image: "US-visa-renewal-1600x900-1-860x510.webp",
    button: { label: "Start Now", link: "/dashboard" },
    highlight: "50 Account Support",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className="w-full bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 py-16 px-6 md:px-12 lg:px-24 relative overflow-hidden transition-all duration-700 ease-in-out">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
        
        {/* Text Section */}
        <div className="flex-1 text-center md:text-left space-y-6">
          {slide.highlight && (
            <span className="inline-block bg-white/20 text-white text-xs font-semibold px-4 py-1 rounded-full uppercase shadow-md backdrop-blur-md">
              {slide.highlight}
            </span>
          )}

          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-xl">
            {slide.title}
          </h1>

          <p className="text-lg md:text-xl text-slate-200 font-medium drop-shadow">
            {slide.subtitle}
          </p>

          {slide.button && (
            <Link to={slide.button.link}>
              <button className="mt-4 bg-white text-slate-900 px-8 py-3 rounded-full font-semibold hover:bg-slate-200 transition duration-300 shadow-lg">
                {slide.button.label}
              </button>
            </Link>
          )}
        </div>

        {/* Image Section */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative p-4 bg-white/20 rounded-3xl backdrop-blur-xl shadow-2xl">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full max-w-md md:max-w-lg rounded-2xl transform hover:scale-105 transition duration-700"
            />
            <div className="absolute -inset-5 bg-white/10 blur-3xl opacity-30 rounded-3xl -z-10"></div>
          </div>
        </div>
      </div>

      {/* Slide Dots */}
      <div className="mt-10 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3.5 h-3.5 rounded-full border border-white ${
              index === currentSlide
                ? "bg-white scale-110"
                : "bg-white/40 hover:bg-white/70"
            } transition-all duration-300`}
          />
        ))}
      </div>

      {/* Background Glow Effects */}
      <div className="absolute -top-28 left-0 w-80 h-80 bg-fuchsia-400 rounded-full blur-3xl opacity-20 animate-ping"></div>
      <div className="absolute -bottom-20 right-0 w-96 h-96 bg-indigo-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
    </section>
  );
};

export default HeroSection;
