"use client";

import { useState } from "react";
import {
  HeartPulse,
  Siren,
  Car,
  Wrench,
  Lightbulb,
  Wallet,
  Package,
  Users,
} from "lucide-react";

const services = [
  { id: "medical", icon: HeartPulse, label: "MEDICAL", color: "#40E0D0" },
  { id: "sos", icon: Siren, label: "SOS", color: "#E74C3C" },
  { id: "mobility", icon: Car, label: "MOBILITY", color: "#DAA520" },
  { id: "home", icon: Wrench, label: "HOME PRO", color: "#DAA520" },
  { id: "utils", icon: Lightbulb, label: "UTILITIES", color: "#40E0D0" },
  { id: "wallet", icon: Wallet, label: "WALLET", color: "#DAA520" },
  { id: "logistics", icon: Package, label: "LOGISTICS", color: "#DAA520" },
  { id: "social", icon: Users, label: "SOCIAL", color: "#40E0D0" },
];

export default function PremiumHub() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="h-screen w-screen bg-[#08080A] text-white font-sans overflow-hidden flex flex-col">

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-4 border-b border-[#141419]">
        <h1 className="text-[#DAA520] font-extrabold tracking-widest text-lg">
          IDSSAR
        </h1>
        <span className="text-gray-400 text-xs">
          Verified ID: +233... | Score: 98
        </span>
      </header>

      {/* MAIN */}
      <div className="flex-1 flex items-center justify-center">

        <div className="relative w-[360px] h-[360px] flex items-center justify-center">

          {/* CENTER HUB */}
          <div className="relative w-[170px] h-[170px] rounded-full flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-[#DAA520]/30 blur-3xl scale-125"></div>

            <div className="relative w-full h-full rounded-full border-[4px] border-[#DAA520] bg-black flex flex-col items-center justify-center shadow-[0_0_100px_rgba(218,165,32,0.6)]">
              <p className="text-gray-500 text-[10px] tracking-widest">
                TOTAL POWER
              </p>

              <h1 className="text-[#DAA520] text-3xl font-extrabold">
                $850.00
              </h1>

              <span className="text-gray-400 text-xs mt-1">
                Spendable Credit
              </span>
            </div>
          </div>

          {/* ORBITS */}
          {services.map((s, i) => {
            const angle = (i / services.length) * 360;
            const Icon = s.icon;

            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className="absolute flex items-center justify-center bg-transparent border-none outline-none"
                style={{
                  width: "80px",
                  height: "80px",
                  transform: `rotate(${angle}deg) translate(140px) rotate(-${angle}deg)`
                }}
              >
                {/* GLOW */}
                <div
                  className="absolute inset-0 rounded-full blur-xl opacity-25"
                  style={{ backgroundColor: s.color }}
                />

                {/* BUTTON */}
                <div
                  className={`w-full h-full rounded-full border-2 flex flex-col items-center justify-center bg-[#0A0B0F]
                  transition-all duration-300
                  hover:scale-110 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]
                  ${active === s.id ? "scale-110 shadow-[0_0_30px_rgba(255,255,255,0.2)]" : ""}
                  `}
                  style={{ borderColor: s.color }}
                >
                  {/* ICON */}
                  <Icon
                    size={28}
                    style={{
                      color: s.color,
                      filter: `drop-shadow(0 0 8px ${s.color})`
                    }}
                  />

                  {/* LABEL (GRAY-WHITE) */}
                  <span className="text-[10px] font-semibold mt-1 text-gray-300 tracking-wide text-center px-1">
                    {s.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}