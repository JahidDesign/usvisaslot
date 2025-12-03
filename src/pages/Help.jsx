// Help.jsx
import React from "react";
import { Helmet } from "react-helmet";
import USVisaSlotSnatcherPopup from "./USVisaSlotSnatcherPopup";

function Help() {
  return (
    <>
      <Helmet>
        <title>
          US Visa Slot Snatcher Help & Demo | Auto US Visa Appointment UI (India)
        </title>
        <meta
          name="description"
          content="Learn how to use the US Visa Slot Snatcher UI demo. View the live dashboard, multi-account layout, and language support for Indian US visa appointment tracking."
        />
        <meta
          name="keywords"
          content="US visa slots India, visa appointment dashboard, visa tool UI, Mumbai Delhi Hyderabad Chennai Kolkata"
        />
      </Helmet>

      <main className="min-h-screen bg-slate-900 text-slate-50 flex flex-col items-center px-4 py-10">
        <header className="max-w-3xl w-full mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            US Visa Slot Snatcher – Help & UI Demo
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            This page showcases the <strong>US Visa Slot Snatcher v3</strong> popup
            interface designed for tracking and managing multiple US visa
            appointment accounts in India with city priority and multi-language
            support.
          </p>
        </header>

        <section className="max-w-3xl w-full grid md:grid-cols-[auto,1fr] gap-6 items-start">
          {/* Popup demo */}
          <div className="flex justify-center">
            <USVisaSlotSnatcherPopup />
          </div>

          {/* SEO-friendly explanatory content */}
          <article className="text-sm md:text-base space-y-4">
            <h2 className="text-xl font-semibold">
              What is the US Visa Slot Snatcher UI?
            </h2>
            <p className="text-slate-300">
              The US Visa Slot Snatcher interface is a compact{" "}
              <strong>React-based popup layout</strong> inspired by Indian
              applicants who need to monitor{" "}
              <strong>US visa interview slots</strong> across cities like{" "}
              Mumbai, Delhi, Hyderabad, Chennai, and Kolkata. It includes a live
              accounts dashboard, target date settings, and multi-language
              labels (English, Hindi, Gujarati, and Telugu).
            </p>

            <h2 className="text-xl font-semibold">Key UI Sections</h2>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              <li>
                <strong>Live Accounts Panel</strong> – shows each email,
                preferred city, target date, and current status (booked,
                scanning, booking, idle).
              </li>
              <li>
                <strong>Multi-language Toggle</strong> – quickly switch interface
                labels between English, Hindi, Gujarati, and Telugu to support
                different Indian family members.
              </li>
              <li>
                <strong>Tabs for Dashboard, Features, and Tech Stack</strong> –
                explains the idea behind multi-account support, city priority,
                and the planned technology stack.
              </li>
              <li>
                <strong>Start / Pause Controls</strong> – demo buttons to start
                or pause all accounts from one place.
              </li>
            </ul>

            <h2 className="text-xl font-semibold">
              How to Use This Component in Your React App
            </h2>
            <ol className="list-decimal list-inside text-slate-300 space-y-1">
              <li>
                Import the component:{" "}
                <code className="bg-slate-800 px-1 py-[1px] rounded">
                  import USVisaSlotSnatcherPopup from "./USVisaSlotSnatcherPopup";
                </code>
              </li>
              <li>
                Place it inside your page layout (like on this Help page) so
                users can see the live UI demo.
              </li>
              <li>
                Optionally connect it to your own backend or state management
                logic if you want to expand the demo further.
              </li>
            </ol>

            <p className="text-slate-400 text-xs italic">
              Note: This page focuses on the <strong>UI and demo experience</strong>.
              Any real automation must comply with all applicable website terms,
              legal requirements, and security best practices.
            </p>
          </article>
        </section>
      </main>
    </>
  );
}

export default Help;
