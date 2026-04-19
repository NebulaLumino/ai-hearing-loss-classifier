"use client";

import { useState } from "react";

export default function Home() {
  const [inputs, setInputs] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!inputs.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs }),
      });
      const data = await res.json();
      setResult(data.result || "No result returned.");
    } catch (e) {
      setResult("Error: " + String(e));
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8 gap-8">
      <div className="max-w-3xl w-full flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
            🎧 Hearing Loss Pattern Classifier
          </h1>
          <p className="text-gray-400 text-lg">
            Input audiogram configuration, bone/air gaps, and symptoms to receive hearing loss type classification, likely cause, and referral recommendation.
          </p>
        </div>

        <div className="bg-gray-800/50 border border-blue-500/20 rounded-2xl p-6 flex flex-col gap-4">
          <label className="text-sm font-semibold text-blue-300 uppercase tracking-wide">
            Audiogram / Symptom Inputs
          </label>
          <textarea
            className="w-full bg-gray-900/80 border border-blue-500/30 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            rows={10}
            placeholder={`Example:\nAudiogram config: sloping sensorineural loss\nBone conduction: OD 25dB, OS 30dB\nAir conduction: OD 45dB, OS 55dB\nAir-bone gap: &lt;10dB bilaterally\nSymptoms: bilateral tinnitus, difficulty with high-pitched voices\nHistory: noise exposure (construction, 10 years)\n\nPaste your audiogram and symptom data here...`}
            value={inputs}
            onChange={(e) => setInputs(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !inputs.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors self-end"
          >
            {loading ? "Analyzing..." : "Classify Hearing Loss Pattern"}
          </button>
        </div>

        {result && (
          <div className="bg-gray-800/50 border border-blue-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-blue-300 uppercase tracking-wide mb-4">Classification Results</h2>
            <div className="prose prose-invert prose-blue max-w-none text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
