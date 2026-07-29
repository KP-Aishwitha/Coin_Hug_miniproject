import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Savings from "./components/Savings";
import Tips from "./components/Tips";
import Contact from "./components/Contact";
import SmartSaver from "./components/SmartSaver";
import Login from "./components/Login";
import MagicNavbar from "./components/MagicNavbar";
import Signup from "./components/Signup";
import Memo from "./components/Memo"; // ✅ Added Memo
import "./App.css";

// Import IntroScreen
import IntroScreen from "./components/IntroScreen";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  if (showIntro) {
    return <IntroScreen />;
  }

  return (
    <Router>
      <div className="app-container">
        <div className="content">
          <MagicNavbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/savings" element={<Savings />} />
            <Route path="/tips" element={<Tips />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/smartsaver" element={<SmartSaver />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/memo" element={<Memo />} /> {/* ✅ New Memo route */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
