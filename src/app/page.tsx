"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [text, setText] = useState("");

  useEffect(() => {
    const iframe = document.createElement('iframe');
    iframe.src = "http://localhost:3000/widget?token=eyJhbGciOiJIUzI1NiJ9.eyJhbGxvd2VkU2l0ZVVybCI6Imh0dHA6Ly9sb2NhbGhvc3Q6MzAwMCIsInByb2R1Y3RJZCI6IjZkODhkZTNiLTk5YWYtNDM0OC05NTE4LWQ1NmE4ZTU0NzhlMyIsImlhdCI6MTc0NzA3MzU3OCwiaXNzIjoiaHR0cHM6Ly9wYXJsZXlhaS5uZXQiLCJhdWQiOiJodHRwczovL3BhcmxleWFpLm5ldC93aWRnZXQifQ.hvzLWbmFnIL-9TSVtcSh4YW14sGhUE6Pk5SW-5JXJuA";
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
