import React from "react";
import { FiZap, FiClock, FiUsers, FiShield } from "react-icons/fi";

const Features = () => {
  const features = [
    {
      icon: <FiZap className="text-pink-500 text-3xl" />,
      title: "1.8s Auto-Booking Concept",
      desc: "Ultra-fast detection and booking flow inspired by automation logic for visa slots.",
    },
    {
      icon: <FiClock className="text-sky-400 text-3xl" />,
      title: "Real-Time Slot Monitoring",
      desc: "Continuous scanning engine concept checks for availability across multiple cities.",
    },
    {
      icon: <FiUsers className="text-emerald-400 text-3xl" />,
      title: "Multi-Account Dashboard",
      desc: "Visual UI concept to manage up to 50 profiles with status indicators and tracking.",
    },
    {
      icon: <FiShield className="text-yellow-400 text-3xl" />,
      title: "Secure UI Design",
      desc: "Clean architecture highlighting login encryption and protected user workflows.",
    },
  ];

  return (
    <section className="py-16 px-4 bg-slate-950 text-center text-slate-100">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 
      bg-gradient-to-r from-indigo-400 to-pink-400 text-transparent bg-clip-text">
        Powerful UI Concepts Built for Speed
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 bg-slate-900 rounded-2xl border border-slate-800 
            shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <div className="flex justify-center mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-slate-100 mb-2">
              {feature.title}
            </h3>
            <p className="text-slate-400 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
