"use client";

import { useState } from "react";

export default function RidePanel() {
  const [step, setStep] = useState<"form" | "searching" | "matched">("form");

  return (
    <div className="bg-black border border-[#1A1A22] rounded-2xl p-6 w-[320px] shadow-xl">
      
      {step === "form" && (
        <>
          <h2 className="text-[#DAA520] font-bold mb-4">Book a Ride</h2>

          <input
            placeholder="Pickup location"
            className="w-full mb-3 p-2 rounded bg-[#111] border border-[#222]"
          />
          <input
            placeholder="Destination"
            className="w-full mb-4 p-2 rounded bg-[#111] border border-[#222]"
          />

          <button
            onClick={() => setStep("searching")}
            className="w-full bg-[#DAA520] text-black py-2 rounded font-semibold"
          >
            Find Driver
          </button>
        </>
      )}

      {step === "searching" && (
        <div className="text-center">
          <p className="text-gray-400">Searching for driver...</p>
          <button
            onClick={() => setStep("matched")}
            className="mt-4 text-[#40E0D0]"
          >
            Simulate Match
          </button>
        </div>
      )}

      {step === "matched" && (
        <div className="text-center">
          <h3 className="text-[#40E0D0] font-bold">Driver Found</h3>
          <p className="text-sm text-gray-400 mt-2">
            Kwame • Toyota Corolla
          </p>
          <p className="text-[#DAA520] mt-2 font-bold">ETA: 3 mins</p>
        </div>
      )}
    </div>
  );
}