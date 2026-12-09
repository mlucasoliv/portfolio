"use client";

import { useRef } from "react";
import { About } from "./home/About";
import { Contact, Footer } from "./home/Contact";
import { Header } from "./home/Header";
import { Hero } from "./home/Hero";
import { Projects } from "./home/Projects";
import { Process, Services } from "./home/Services";
import { useReveal } from "./useReveal";

export function Home() {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    // overflow-x: clip (e não hidden) para não criar um contêiner de rolagem:
    // as animações ligadas à rolagem (.drift) precisam enxergar a página.
    <div ref={root} className="min-h-screen overflow-x-clip">
      <div className="progress" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
