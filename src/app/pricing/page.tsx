"use client";

import FooterSection from "@/components/footer";
import { HeroHeader } from "@/components/header";
import Pricing from "@/components/pricing";
import PricingComparator from "@/components/pricing-comparator";
import FAQsThree from "@/components/faqs-3";

export default function Home() {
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
