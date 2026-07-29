import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";

const MagicNavbar = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const highlightRef = useRef(null);
  const itemsRef = useRef([]);
  const location = useLocation();

  const menuItems = useMemo(
    () => [
      { name: "Dashboard", path: "/" },
      { name: "Savings", path: "/savings" },
      { name: "Tips", path: "/tips" },
      { name: "Contact", path: "/contact" },
      { name: "SmartSaver", path: "/smartsaver" },
      { name: "Memo", path: "/memo" },
      { name: "Login", path: "/login" },
    ],
    []
  );

  const updateHighlight = (index) => {
    if (itemsRef.current[index] && highlightRef.current) {
      const activeItem = itemsRef.current[index];
      highlightRef.current.style.left = `${activeItem.offsetLeft}px`;
      highlightRef.current.style.width = `${activeItem.offsetWidth}px`;
    }
  };

  useEffect(() => {
    const currentIndex = menuItems.findIndex(
      (item) => item.path === location.pathname
    );
    if (currentIndex !== -1) {
      setActiveIndex(currentIndex);
    }
  }, [location.pathname, menuItems]);

  useEffect(() => {
    updateHighlight(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    const handleResize = () => updateHighlight(activeIndex);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex]);

  const styles = {
    navContainer: {
      position: "relative",
      background: "#0aa6eeff",
      padding: "10px",
      borderRadius: "30px",
      border: "1.2px solid #ddd",
      display: "flex",
      justifyContent: "center",
      margin: "20px auto 10px auto", // top, right, bottom, left
      boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
      fontFamily: "Arial, sans-serif",
    },
    navigation: {
      display: "flex",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    listItem: {
      position: "relative",
      padding: "10px 20px",
      cursor: "pointer",
      fontSize: "1.1em",
      fontWeight: "bold",
      whiteSpace: "nowrap",
      zIndex: 1,
    },
    highlight: {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      height: "80%",
      background: "linear-gradient(45deg, #293ceeff, #ffffffff)",
      borderRadius: "25px",
      transition: "left 0.3s ease, width 0.3s ease",
      zIndex: 0,
    },
    link: {
      textDecoration: "none",
      color: "#fff",
      transition: "color 0.3s ease",
    },
    activeLink: {
      color: "#000",
    },
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f0f0",
      }}
    >
      <div style={styles.navContainer}>
        <div ref={highlightRef} style={styles.highlight}></div>
        <ul style={styles.navigation}>
          {menuItems.map((item, index) => (
            <li
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              style={styles.listItem}
            >
              <Link
                to={item.path}
                style={{
                  ...styles.link,
                  ...(index === activeIndex ? styles.activeLink : {}),
                }}
                onClick={() => setActiveIndex(index)}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MagicNavbar;
