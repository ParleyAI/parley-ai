"use client";

import { useEffect, useState } from "react";
import { initWidget } from "parleyai-nodejs-sdk";

export default function Home() {
  const [text, setText] = useState("");

  useEffect(() => {
    initWidget({
      token: "eyJhbGciOiJIUzI1NiJ9.eyJwcm9kdWN0SWQiOiI2OWFiNmQyNS1jNjExLTRjODEtOGFkMS04YzNmOTUzNzU1OTIiLCJpYXQiOjE3NDcyNTYzNDYsImlzcyI6Imh0dHBzOi8vcGFybGV5YWkubmV0IiwiYXVkIjoiaHR0cHM6Ly9wYXJsZXlhaS5uZXQvd2lkZ2V0In0.G5JZ9m-d0TGLszSRap6_4m3W_GwzmCidfIl6tOIgitg",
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
    <main className="">
      Frame {text}
    </main>
  );
}
