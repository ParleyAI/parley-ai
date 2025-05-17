"use client";

import FooterSection from "@/components/footer";
import { HeroHeader } from "@/components/header";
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
