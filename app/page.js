"use client";
import { useState } from "react";

export default function Page() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  async function analyze() {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ repoUrl: input }),
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <main className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-xl font-bold">🚀 GitHub Repo Analyzer</h1>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter repo URL or owner/repo"
          className="flex-1 border p-2 rounded"
        />
        <button
          onClick={analyze}
          className="bg-black text-white px-4 rounded"
        >
          Analyze
        </button>
      </div>

      {result && (
        <pre className="bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </main>
  );
}
