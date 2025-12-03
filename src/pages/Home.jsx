import React from "react";
import { Helmet } from "react-helmet";
import HeroSection from "../components/HeroSection";
import PurposeSection from "../components/PurposeSection";
import TechStackSection from "../components/TechStackSection";
import UIDesignSection from "../components/UIDesignSection";
import FeatureList from "./FeatureList";
import HowItWorks from "./HowItWorks";
import FinanceDashboard from "./FinanceDashboard";
import SlotMonitorDemo from "./SlotMonitorDemo";

const Home = () => {
  const meta = {
    title: "US Visa Slot Snatcher v3 | 1.8s Auto-Booking UI Concept for India",
    description:
      "US Visa Slot Snatcher v3 is a high-speed UI concept for monitoring and booking US visa interview slots in India with multi-account dashboards, smart city priority, and a modern, dark interface.",
    keywords:
      "US visa slots India, visa appointment, auto booking UI, slot snatcher, Mumbai Delhi Hyderabad Chennai Kolkata, multi account dashboard",
    author: "Slot Snatcher Team",
    url: "https://your-domain.com",
    image: "/slot-snatcher-logo.png", 
  };

  return (
    <div>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords} />
        <meta name="author" content={meta.author} />

        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:image" content={meta.image} />
        <meta property="og:url" content={meta.url} />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/png" href={meta.image} />
      </Helmet>

      <HeroSection />
      <PurposeSection/>
      <HowItWorks />
      <FinanceDashboard />
      <SlotMonitorDemo />
      <TechStackSection />
      <UIDesignSection />
      <FeatureList />
    </div>
  );
};

export default Home;
