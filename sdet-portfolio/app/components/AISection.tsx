"use client";
import { useState } from "react";

export default function AISection() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generate = async () => {
    const res = await fetch("/api/gpt", {
      method: "POST",
      body: JSON.stringify({ prompt: input })
    });

    const data = await res.json();
    setOutput(data.result);
  };

  return (
    <section className="p-10">
      <textarea
        className="text-black w-full"
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={generate}>Generate</button>
      <pre>{output}</pre>
    </section>
  );
}