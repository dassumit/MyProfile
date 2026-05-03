import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Dashboard from "./components/Dashboard";
import AISection from "./components/AISection";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Hero />
      <Projects />
      <Dashboard />
      <AISection />
    </main>
  );
}