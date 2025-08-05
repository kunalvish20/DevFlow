import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeroSection from "./components/HeroSection";
import TerminalEditor from "./components/TerminalEditor";
import PreFooter from "./components/PreFooter";
import AboutUs from "./components/AboutUs";
import Features from "./components/Features";
import Insights from "./components/Insights";
import Testimonials from "./components/Testimonials";
import TabSection from "./components/TabSection";
import SignupBanner from "./components/SignupBanner";

function App() {
  const [showTerminal, setShowTerminal] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!showTerminal ? (
        <motion.div
          key="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <HeroSection onLaunch={() => setShowTerminal(true)} />
          <TabSection />
          <AboutUs />
          <Features />
          <Insights />
          <Testimonials />
          <SignupBanner />
          <PreFooter />
        </motion.div>
      ) : (
        <motion.div
          key="terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <TerminalEditor onClose={() => setShowTerminal(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;