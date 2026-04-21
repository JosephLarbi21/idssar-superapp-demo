"use client";

export default function Navbar() {
  return (
    <div className="w-full px-6 py-4 flex justify-between items-center backdrop-blur-md bg-white/5 border-b border-white/10">
      <h1 className="font-bold text-lg">IDSSAR</h1>

      <div className="flex items-center gap-4 text-sm">
        <span className="text-gray-300">Demo User</span>
        <div className="w-8 h-8 rounded-full bg-white/20" />
      </div>
    </div>
  );
}
