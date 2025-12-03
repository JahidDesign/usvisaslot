import React from "react";
import { Helmet } from "react-helmet";

const About = () => {
  const meta = {
    title: "About • US Visa Slot Snatcher v3",
    description:
      "US Visa Slot Snatcher v3 is a concept UI for ultra-fast US visa interview slot monitoring and booking in India, with a focus on speed, clarity, and multi-account control.",
  };

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>

      {/* Hero Banner */}
      <div className="w-full h-64 bg-cover bg-center bg-[url('/UnitedStates_1636465518.jpg')] flex items-center justify-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold drop-shadow-lg text-center px-4">
          About US Visa Slot Snatcher v3
        </h1>
      </div>

      <section className="bg-slate-950 py-16 px-6">
        <div className="max-w-5xl mx-auto text-slate-100">
          {/* Intro Paragraph */}
          <p className="text-slate-200 text-lg leading-relaxed text-justify mb-12">
            US Visa Slot Snatcher v3 is a modern, high-speed UI concept designed
            around one core idea: making US visa interview slot tracking and booking
            in India feel fast, clear, and under control. It focuses on user
            experience, dashboard clarity, and visual workflows for managing many
            profiles at once — not on bypassing systems or breaking rules. The goal
            is to imagine what a clean, transparent, power-user tool could look like.
          </p>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-slate-900 p-6 rounded-xl shadow-md hover:shadow-xl transition border border-slate-800">
              <img
                src="https://images.pexels.com/photos/8296974/pexels-photo-8296974.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Mission"
                className="w-16 h-16 mb-4 rounded-lg object-cover"
              />
              <h2 className="text-2xl font-semibold text-sky-400 mb-2">
                Our Mission (Concept)
              </h2>
              <p className="text-slate-200 text-justify text-sm md:text-base">
                The mission behind this concept is to show how a transparent,
                data-driven interface could help users monitor visa slots more
                efficiently — using clear dashboards, alerts, and smart priorities.
                It focuses on speed of awareness and clarity of information, not on
                abusing or exploiting official systems.
              </p>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl shadow-md hover:shadow-xl transition border border-slate-800">
              <img
                src="https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Vision"
                className="w-16 h-16 mb-4 rounded-lg object-cover"
              />
              <h2 className="text-2xl font-semibold text-sky-400 mb-2">
                Our Vision
              </h2>
              <p className="text-slate-200 text-justify text-sm md:text-base">
                The vision is to inspire better tools and experiences around complex
                booking flows — where users can see all their profiles, cities, and
                timelines in one place. A future where interfaces are honest,
                explainable, and designed for humans, even when the process itself
                is stressful and competitive.
              </p>
            </div>
          </div>

          {/* Concept / Creator Card */}
          <div className="mt-20">
            <h2 className="text-2xl font-semibold text-sky-400 mb-6 text-center">
              Concept & Design
            </h2>

            <div className="bg-slate-900 shadow-xl rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 hover:shadow-2xl transition border border-slate-800">
              <img
                src="https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Product Concept Designer"
                className="w-40 h-40 object-cover rounded-full border-4 border-sky-500"
              />
              <div>
                <h3 className="text-2xl font-bold text-slate-50">
                  Product Concept & UI Design
                </h3>
                <p className="text-sm text-slate-400 italic">
                  Designed as a high-speed, power-user dashboard concept.
                </p>
                <p className="mt-4 text-slate-200 text-justify leading-relaxed text-sm md:text-base">
                  This project is a UI/UX and product-thinking exercise — imagining how
                  a serious slot monitoring tool might look and feel if it were built
                  with modern design, dark-mode dashboards, and multi-account support
                  in mind. It does not represent an official product, and any real
                  implementation must respect laws, website terms, and platform
                  policies at all times.
                </p>
              </div>
            </div>

            <p className="mt-6 text-xs text-slate-500 text-center">
              Disclaimer: This is a conceptual interface and not affiliated with the
              U.S. Department of State, ustraveldocs.com, CGI, or any embassy or
              consulate. All trademarks belong to their respective owners.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
