import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {/* Footer or other sections could go here */}
      <section className="bg-white py-12 text-center">
        <h3 className="text-[#009ca6] font-semibold text-xl">Why Regular Health Check-ups Are Essential</h3>
        <p className="text-gray-500 text-sm mt-2">Benefits of routine health checkups:</p>
      </section>
    </main>
  );
}
