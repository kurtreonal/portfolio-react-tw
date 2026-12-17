import { useState } from "react";
import { MotionConfig } from "motion/react";
import SmoothScroll from "./providers/SmoothScroll";
import { LoadedContext } from "./providers/Loader";
import Preloader from "./components/Preloader";
import Cursor from "./components/fx/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Works from "./components/Works";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [revealed, setRevealed] = useState(false);
  const [preloading, setPreloading] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <LoadedContext.Provider value={revealed}>
          {preloading && <Preloader onReveal={() => setRevealed(true)} onDone={() => setPreloading(false)} />}
          <Cursor />
          <Navbar />
          <main>
            <Hero />
            <Works />
            <About />
            <Services />
            <Contact />
          </main>
          <Footer />
        </LoadedContext.Provider>
      </SmoothScroll>
    </MotionConfig>
  );
}
