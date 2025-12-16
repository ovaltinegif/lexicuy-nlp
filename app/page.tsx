"use client";

import { useState } from "react";
import { Header } from "../src/components/Header";

export default function Home() {
  const [text, setText] = useState("");

  return (
    <main className="min-h-screen pb-20">
      <Header />

      <div className="max-w-6xl mx-auto px-6">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
          className="w-full h-40 p-4 rounded-xl bg-white text-black"
        />

        <p className="mt-4 text-wine-200">Characters: {text.length}</p>
      </div>
    </main>
  );
}
