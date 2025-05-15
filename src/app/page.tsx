"use client";

import { useEffect, useState } from "react";
import { initWidget } from "parleyai-nodejs-sdk";
import HeroSection from "@/components/hero-section";

export default function Home() {
  const [text, setText] = useState("");

  useEffect(() => {
    initWidget({
      token: "eyJhbGciOiJIUzI1NiJ9.eyJwcm9kdWN0SWQiOiI1ZjEyNzk1NS04NmE5LTQyN2QtOTBhMS05NzcwYmMzOTc1N2MiLCJpYXQiOjE3NDczMjQ4ODIsImlzcyI6Imh0dHBzOi8vcGFybGV5YWkubmV0IiwiYXVkIjoiaHR0cHM6Ly9wYXJsZXlhaS5uZXQvd2lkZ2V0In0.sNFjz-Gm4oRICJQfBVEFImei-j_CpyW6H91rkon_IVM",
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
    <HeroSection />
  );
}
