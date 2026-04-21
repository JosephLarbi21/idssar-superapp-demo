import Orbit from "../components/Orbit";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="flex flex-col items-center justify-center">
        <Orbit />
      </div>
    </main>
  );
}