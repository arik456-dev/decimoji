"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AvatarImage from "../atoms/avatar_image";
import AvatarInput from "../molecules/avatar_input";

export default function AvatarGenerator() {
  const [inputSeed, setInputSeed] = useState("");
  const [generatedSeed, setGeneratedSeed] = useState("dicemoji");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGenerate = () => {
    if (!inputSeed.trim()) return;
    setLoading(true);

    setTimeout(() => {
      const seed = inputSeed.trim();
      setGeneratedSeed(seed);
      setLoading(false);
      router.push(`/avatar/${seed}`);
    }, 600);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-6 w-full max-w-sm">
      <AvatarImage seed={generatedSeed} />

      <AvatarInput
        value={inputSeed}
        onChange={setInputSeed}
        onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
      />

      <button
        onClick={handleGenerate}
        disabled={!inputSeed.trim() || loading}
        className={`w-full py-3 rounded-xl font-medium transition
          ${
            loading || !inputSeed.trim()
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }
        `}
      >
        {loading ? "Generating..." : "Generate Avatar"}
      </button>
    </div>
  );
}