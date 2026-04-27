"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const items = [
  { id: "SOS", icon: "🚨", color: "#E74C3C", cost: 0, message: "Emergency services alerted" },
  { id: "Mobility", icon: "🚗", color: "#DAA520", cost: 50, message: "Driver is on the way" },
  { id: "HomePro", icon: "🛠️", color: "#DAA520", cost: 80, message: "Professional assigned" },
  { id: "Utilities", icon: "💡", color: "#40E0D0", cost: 30, message: "Utility service requested" },
  { id: "Wallet", icon: "💰", color: "#DAA520", cost: 0, message: "Wallet opened successfully" },
  { id: "Logistics", icon: "📦", color: "#DAA520", cost: 40, message: "Courier assigned" },
  { id: "Social", icon: "🤝", color: "#40E0D0", cost: 0, message: "Social services opened" },
  { id: "Medical", icon: "👨‍⚕️", color: "#40E0D0", cost: 150, message: "Medical team dispatched" },
];

export default function Orbit() {
  const [active, setActive] = useState("Central Hub");
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState(850);
  const [history, setHistory] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState("");

  const handleClick = (item: (typeof items)[0]) => {
    if (balance < item.cost) {
      setSelectedMessage("Insufficient balance");
      setShowModal(true);
      return;
    }

    setLoading(true);
    setActive(item.id);

    setTimeout(() => {
      setLoading(false);

      if (item.cost > 0) {
        setBalance((prev) => prev - item.cost);

        setHistory((prev) => [
          {
            id: Math.random(),
            service: item.id,
            cost: item.cost,
          },
          ...prev,
        ]);
      }

      setSelectedMessage(item.message);
      setShowModal(true);
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center py-16">

      {/* 💳 POWER HUB CARD */}
      <div className="mb-8 px-8 py-5 rounded-2xl border border-[#1A1A22] bg-black/60 backdrop-blur-xl text-center shadow-lg">
        <p className="text-xs text-gray-400 tracking-widest">TOTAL POWER</p>
        <h2 className="text-3xl font-extrabold text-[#DAA520]">
          ${balance.toFixed(2)}
        </h2>
        <p className="text-xs text-gray-500">Spendable Credit</p>
      </div>

      {/* 🌀 ORBIT SYSTEM */}
      <div className="relative w-[360px] h-[360px] flex items-center justify-center">

        {/* GOLD GLOW */}
        <div className="absolute w-48 h-48 bg-[#DAA520]/20 blur-3xl rounded-full" />

        {/* 🔥 CENTRAL HUB */}
        <motion.div
          key={active}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-36 h-36 rounded-full flex flex-col items-center justify-center bg-black border-4"
          style={{
            borderColor: "#DAA520",
            boxShadow: "0 0 50px rgba(218,165,32,0.35)",
          }}
        >
          <p className="text-[10px] text-gray-400">ACTIVE</p>
          <p className="text-sm font-bold text-white text-center px-2">
            {loading ? "Processing..." : active}
          </p>
        </motion.div>

        {/* ⚡ ORBIT BUTTONS */}
        {items.map((item, i) => {
          const angle = (i / items.length) * 360;

          return (
            <button
              key={item.id}
              onClick={() => handleClick(item)}
              className="absolute w-16 h-16 rounded-full flex flex-col items-center justify-center text-white bg-black transition hover:scale-110"
              style={{
                border: `2px solid ${item.color}`,
                transform: `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`,
                boxShadow: `0 0 15px ${item.color}40`,
              }}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[8px] mt-1 uppercase tracking-wider">
                {item.id}
              </span>
            </button>
          );
        })}
      </div>

      {/* 📊 HISTORY */}
      <div className="mt-10 w-full max-w-md">
        <h3 className="text-xs text-gray-500 mb-2 tracking-widest">
          RECENT ACTIVITY
        </h3>

        {history.length === 0 ? (
          <p className="text-xs text-gray-600">No transactions yet</p>
        ) : (
          history.map((tx) => (
            <div
              key={tx.id}
              className="flex justify-between items-center px-4 py-2 mb-2 rounded-lg bg-black/50 border border-[#1A1A22] text-sm"
            >
              <span>{tx.service}</span>
              <span className="text-red-400">-${tx.cost}</span>
            </div>
          ))
        )}
      </div>

      {/* 💬 MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 40 }}
              className="bg-black border border-[#1A1A22] rounded-2xl p-6 w-[300px] text-center shadow-xl"
            >
              <h2 className="text-lg font-bold text-[#DAA520] mb-2">
                Request Complete
              </h2>

              <p className="text-sm text-gray-400">
                {selectedMessage}
              </p>

              <button
                onClick={() => setShowModal(false)}
                className="mt-5 w-full py-2 rounded-lg bg-[#DAA520] text-black font-semibold hover:opacity-90"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}