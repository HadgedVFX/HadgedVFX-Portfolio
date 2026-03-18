import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Creators from "@/components/Creators";
import About from "@/components/About";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Creators />
      <About />
      <Process />
      <Portfolio />
      <Contact />
    </main>
  );
}
