import React from 'react';
import { useNavigate } from 'react-router-dom';
export default function Admin(){
const navigate = useNavigate();
  return (
    
      <div
      style={{
        backgroundColor: "#66cdaa",
        minHeight: "100vh",
        paddingTop: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1 style={{ color: "#003366", marginBottom: 20 }}>Admin Portal</h1>

      <div
        style={{
          background: "white",
          padding: 24,
          borderRadius: 12,
          width: 360,
          boxShadow: "0 4px 8px rgba(0,0,0,0.12)",
        }}
      >
        <h2 style={{ marginBottom: 12 }}>Admin Login</h2>
        <input
          type="text"
          placeholder="Admin Username"
          style={{ width: "100%", padding: 8, margin: "8px 0" }}
        />
        <input
          type="password"
          placeholder="Password"
          style={{ width: "100%", padding: 8, margin: "8px 0" }}
        />
        <button
          onClick={() => {
            alert("Admin login simulated");
            navigate("/");
          }}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 8,
            background: "#00796b",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </div>
    </div>
    
  );
}
