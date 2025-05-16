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

export default function Home() {
    const [text, setText] = useState("");

    useEffect(() => {
        initWidget({
            token: "eyJhbGciOiJIUzI1NiJ9.eyJwcm9kdWN0SWQiOiI1ZjEyNzk1NS04NmE5LTQyN2QtOTBhMS05NzcwYmMzOTc1N2MiLCJpYXQiOjE3NDczODQwNjcsImlzcyI6Imh0dHBzOi8vcGFybGV5YWkubmV0IiwiYXVkIjoiaHR0cHM6Ly9wYXJsZXlhaS5uZXQvd2lkZ2V0In0.XeLdxbdVlFdhe3M1Q7CMxGa8PBE2clHZ1vbCejhLRwU",
            onAccept: (data) => {
                const message = data.data.price.toString()
                setText(message)
            },
            onMessage: (data) => {
                console.log("Message received:", data.message);
            }
        })
    }, []);

    return (
        <>
            <HeroHeader />
            <Pricing />
            <PricingComparator />
            <FAQsThree />
            <FooterSection />
        </>
    );
}
