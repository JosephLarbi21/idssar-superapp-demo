import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl md:text-6xl font-bold text-center">
        IDSSAR SuperApp
      </h1>

      <p className="mt-6 text-lg text-gray-400 text-center max-w-xl">
        Complete Economic & Social Operating System with Verified Identity,
        Emergency Services, and $1000 Credit Access.
      </p>

      <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
        {["Police", "Medical", "Ride", "Courier", "Utility", "Wallet"].map(
          (item) => (
            <div
              key={item}
              className="border border-gray-700 px-4 py-3 rounded-xl text-center"
            >
              {item}
            </div>
          ),
        )}
      </div>

      <Link
        href="/dashboard"
        className="mt-10 bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
      >
        Launch Demo App →
      </Link>
    </main>
  );
}
