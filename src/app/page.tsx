"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [text, setText] = useState("");

  useEffect(() => {
    const iframe = document.createElement('iframe');
    iframe.src = `http://localhost:3000/widget`;
    iframe.style.cssText = 'position:fixed;bottom:20px;right:20px;width:350px;height:500px;border:none;';
    document.body.appendChild(iframe);

    window.addEventListener('message', (event) => {
      if (event.origin !== 'http://localhost:3000') return; // Replace with your domain
      const data = event.data as { message: string };
      const message = data.message;
      setText(message)
    });
  }, []);

  return (
    <main className="">
      Frame {text}
    </main>
  );
}
