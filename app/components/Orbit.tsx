"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const items = [
  {
    id: "Police",
    icon: "🚓",
    cost: 200,
    message: "Emergency services alerted",
  },
  { id: "Ride", icon: "🚗", cost: 50, message: "Driver is on the way" },
  { id: "Medical", icon: "🏥", cost: 150, message: "Medical team dispatched" },
  { id: "Wallet", icon: "💰", cost: 0, message: "Wallet opened successfully" },
  { id: "Utility", icon: "💡", cost: 30, message: "Utility service requested" },
  { id: "Courier", icon: "📦", cost: 40, message: "Courier assigned" },
];

export default function Orbit() {
  const [active, setActive] = useState("Hub");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState("");
  const [balance, setBalance] = useState(1000);
  const [history, setHistory] = useState<any[]>([]);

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

      // Deduct credit
      setBalance((prev) => prev - item.cost);

      // Save history
      setHistory((prev) => [
        {
          id: Math.floor(Math.random() * 1000000),
          service: item.id,
          cost: item.cost,
          time: new Date().toLocaleTimeString(),
        },
        ...prev,
      ]);

      setSelectedMessage(item.message);
      setShowModal(true);
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Credit Card */}
      <div className="mb-6 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-8 py-6 text-center shadow-lg">
        <p className="text-sm text-gray-400">Available Credit</p>
        <h2 className="text-3xl font-bold">${balance}</h2>
      </div>

      {/* Orbit */}
      <div className="relative w-[320px] h-[320px] flex items-center justify-center">
        <div className="absolute w-40 h-40 bg-blue-500/20 blur-3xl rounded-full" />

        <motion.div
          key={active}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-28 h-28 rounded-full bg-white text-black flex items-center justify-center font-bold shadow-xl"
        >
          {loading ? "..." : active}
        </motion.div>

        {items.map((item, i) => {
          const angle = (i / items.length) * 360;

          return (
            <button
              key={item.id}
              onClick={() => handleClick(item)}
              className="absolute w-14 h-14 rounded-full bg-white/90 text-black flex items-center justify-center hover:scale-110 transition shadow-md"
              style={{
                transform: `rotate(${angle}deg) translate(140px) rotate(-${angle}deg)`,
              }}
            >
              {item.icon}
            </button>
          );
        })}
      </div>

      {/* Status */}
      <p className="mt-6 text-gray-400 text-sm">
        {loading ? "Processing request..." : `Service: ${active}`}
      </p>

      {/* 🔥 TRANSACTION HISTORY */}
      <div className="mt-10 w-full max-w-md">
        <h3 className="text-sm text-gray-400 mb-2">Recent Activity</h3>

        <div className="space-y-2">
          {history.length === 0 && (
            <p className="text-xs text-gray-500">No transactions yet</p>
          )}

          {history.map((tx) => (
            <div
              key={tx.id}
              className="flex justify-between items-center bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm"
            >
              <span>{tx.service}</span>
              <span className="text-red-400">-${tx.cost}</span>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 40 }}
              className="bg-white text-black rounded-2xl p-6 w-[300px] text-center shadow-xl"
            >
              <h2 className="text-lg font-bold mb-2">✅ Request Complete</h2>

              <p className="text-sm text-gray-600">{selectedMessage}</p>

              <button
                onClick={() => setShowModal(false)}
                className="mt-5 w-full bg-black text-white py-2 rounded-lg"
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
