"use client";

import { useEffect, useState } from "react";
import { initWidget } from "parleyai-nodejs-sdk";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-9";
import ContentSection from "@/components/content-2";
import StatsSection from "@/components/stats-4";
import TestimonialsSection from "@/components/testimonials";
import CallToAction from "@/components/call-to-action";
import FooterSection from "@/components/footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ContentSection />
      <StatsSection />
      <TestimonialsSection />
      <CallToAction />
      <FooterSection />
    </>
  );
}
