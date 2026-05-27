import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const TwoFAVerification = () => {
  const [totp, setTotp] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleTokenVerification = async (e) => {
    e.preventDefault();

    try {
      // getting token saved during login
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");

      console.log("TOKEN:", token);

      const res = await fetch(
        "http://localhost:7001/api/auth/2fa/verify",
        {
          method: "POST",
          credentials: "include",
          headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
},
          body: JSON.stringify({
            token: totp.trim(),
          }),
        }
      );

      const data = await res.json();

      console.log("VERIFY RESPONSE:", data);

      if (res.ok || data.success || data.verified) {
        // save verification status
        sessionStorage.setItem("is2FAVerified", "true");

        // redirect to home page
        navigate("/home");
      } else {
        setError(data.message || "Invalid OTP");
      }
    } catch (err) {
      console.log(err);
      setError("Verification failed");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#111827",
      }}
    >
      <form
        onSubmit={handleTokenVerification}
        style={{
          background: "#1f2937",
          padding: "40px",
          borderRadius: "12px",
          width: "350px",
          textAlign: "center",
          boxShadow: "0px 0px 15px rgba(0,0,0,0.5)",
        }}
      >
        <h1
          style={{
            color: "white",
            marginBottom: "10px",
            fontSize: "32px",
            fontWeight: "bold",
          }}
        >
          Verify OTP
        </h1>

        <p style={{ color: "#9ca3af", marginBottom: "25px" }}>
          Enter your authenticator code
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={totp}
          onChange={(e) => setTotp(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #374151",
            background: "#111827",
            color: "white",
            marginBottom: "20px",
            outline: "none",
            fontSize: "16px",
          }}
        />

        {error && (
          <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>
        )}

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            background: "#2563eb",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Verify OTP
        </button>
      </form>
    </div>
  );
};

export default TwoFAVerification;