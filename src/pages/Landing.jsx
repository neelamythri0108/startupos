import Navbar from "../components/layout/Navbar";
import Hero from "../components/common/Hero";
import Features from "../components/common/Features";
import About from "../components/common/About";
import Contact from "../components/common/Contact";

export default function Landing() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Contact />
    </>
  );
}