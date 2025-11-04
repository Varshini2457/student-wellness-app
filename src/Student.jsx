import React, { useState, useEffect } from "react";

export default function StudentDashboard() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  const handleSectionClick = (section) => {
    setActiveSection(section);
  };

  const getSectionContent = () => {
    switch (activeSection) {
      case "records":
        return "Your health records include vaccination history, medical reports, and prescriptions securely stored.";
      case "appointments":
        return "Book appointments with campus doctors, counselors, or wellness coaches at your convenience.";
      case "wellness":
        return "Explore mental health tips, fitness routines, and nutrition guides curated for student life.";
      default:
        return "";
    }
  };

  const buttonStyle = {
    padding: "14px 24px",
    background: "linear-gradient(135deg, #009688, #00796b)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "600",
    transition: "all 0.3s ease",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "linear-gradient(135deg, #e0f7fa, #fce4ec)",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", color: "#004d40", marginBottom: "30px" }}>
        Student Dashboard
      </h1>

      {showWelcome && (
        <div
          style={{
            background: "#ffffff",
            color: "#004d40",
            padding: "20px 24px",
            borderRadius: "12px",
            boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
            marginBottom: "24px",
            fontSize: "1rem",
            fontWeight: "500",
            maxWidth: "600px",
            position: "relative",
          }}
        >
          Welcome to your personalized dashboard! Use the buttons below to explore your health and wellness tools.
        </div>
      )}

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "30px" }}>
        <button style={buttonStyle} onClick={() => handleSectionClick("records")}>
          Health Records
        </button>
        <button style={buttonStyle} onClick={() => handleSectionClick("appointments")}>
          Book Appointment
        </button>
        <button style={buttonStyle} onClick={() => handleSectionClick("wellness")}>
          Wellness Resources
        </button>
      </div>

      {activeSection && (
        <div
          style={{
            background: "#ffffff",
            color: "#004d40",
            padding: "20px 24px",
            borderRadius: "12px",
            boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
            fontSize: "1rem",
            fontWeight: "500",
            maxWidth: "600px",
            textAlign: "left",
          }}
        >
          <strong>{activeSection === "records" && "Health Records"}</strong>
          {activeSection === "appointments" && <strong>Appointments</strong>}
          {activeSection === "wellness" && <strong>Wellness Resources</strong>}
          <p style={{ marginTop: "10px" }}>{getSectionContent()}</p>
        </div>
      )}
    </div>
  );
}
