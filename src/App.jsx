import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState, useEffect, lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import TechMarquee from "./components/TechMarquee";
import About from "./Pages/About";
import WelcomeScreen from "./Pages/WelcomeScreen";
import AnimatedBackground from "./components/Background";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";

const Portofolio = lazy(() => import("./Pages/Portofolio"));
const ContactPage = lazy(() => import("./Pages/Contact"));
const ProjectDetails = lazy(() => import("./components/ProjectDetail"));
const NotFoundPage = lazy(() => import("./Pages/404"));

const LandingPage = ({ showWelcome, setShowWelcome }) => {
  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      {!showWelcome && (
        <>
          <ScrollProgress />
          <Navbar />

          <Home />
          <TechMarquee />
          <About />
          <Suspense fallback={<div className="h-20" />}>
            <Portofolio />
            <ContactPage />
          </Suspense>
          <Footer />
          <BackToTop />
        </>
      )}
    </>
  );
};

const ProjectPageLayout = () => (
  <>
    <ScrollProgress />
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectDetails />
    </Suspense>
    <Footer />
    <BackToTop />
  </>
);

function App() {
  const [showWelcome, setShowWelcome] = useState(() => {
    try {
      return !sessionStorage.getItem("welcomeShown");
    } catch {
      return true;
    }
  });

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      easing: "ease-out-cubic",
      offset: 40,
    });
  }, []);

  const handleWelcomeComplete = () => {
    try {
      sessionStorage.setItem("welcomeShown", "true");
    } catch {
      // ignore storage errors
    }
    setShowWelcome(false);
  };

  return (

    <HelmetProvider>
      <div className="pointer-events-none">
        <AnimatedBackground />
        <CursorGlow />
      </div>
      <BrowserRouter>
        <Routes>
          {/* PUBLIC */}
          <Route
            path="/"
            element={
              <LandingPage
                showWelcome={showWelcome}
                setShowWelcome={handleWelcomeComplete}
              />
            }
          />

          <Route path="/project/:slug" element={<ProjectPageLayout />} />

          {/* 404 */}
          <Route
            path="*"
            element={
              <Suspense fallback={null}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;