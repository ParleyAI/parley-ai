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
import { HeroHeader } from "@/components/header";
import Pricing from "@/components/pricing";
import PricingComparator from "@/components/pricing-comparator";
import FAQsThree from "@/components/faqs-3";
import AboutSection from "@/components/content-5";

export default function Home() {
    return (
        <>
            <HeroHeader />
            <AboutSection />
            <FooterSection />
        </>
    );
}
