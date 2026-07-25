import Features from "../components/Features";
import Navbar from "../components/Navbar"; 
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
<Navbar />
      <Hero />
<Features />
<Pricing />
<Footer />
</main>
  );
}