import React, { useEffect, useState } from "react";
import "./IntroScreen.css";

const IntroScreen = ({ onFinish }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // total time = animation (3s) + extra 3s stay = 6s
    const timer = setTimeout(() => {
      setShow(false);
      onFinish && onFinish();
    }, 6000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  if (!show) return null;

  return (
    <div className="intro-screen">
      <div className="letters">
        <span className="letter">
          <em style={{ fontFamily: "Algerian, serif" }}>M</em>
        </span>
        <span className="letter">
          <em style={{ fontFamily: "Algerian, serif" }}>A</em>
        </span>
        <span className="letter">
          <em style={{ fontFamily: "Algerian, serif" }}>N</em>
        </span>
      </div>
      <div className="tagline">
        <em style={{ fontFamily: "Algerian, serif" }}>Coin Hug </em>
      </div>
    </div>
  );
};

export default IntroScreen;
