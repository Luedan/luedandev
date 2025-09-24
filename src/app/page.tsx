"use client"
import React from "react";

const OfflineComponent: React.FC = () => {
  React.useEffect(() => {
    // Prevent scrolling and interaction
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        zIndex: 9999,
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.85)",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "2rem",
      }}
      tabIndex={-1}
      aria-modal="true"
      role="dialog"
    >
      <h1>Offline Mode</h1>
      <p>The page is temporarily disabled.</p>
    </div>
  );
};

export default OfflineComponent;
