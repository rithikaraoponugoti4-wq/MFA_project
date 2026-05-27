import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";


const TwoFASetup = () => {
  const navigate = useNavigate();
  const hasFetched = useRef(false);

  const [response, setResponse] = useState({
    qrCodeUrl: "",
    secret: "",
  });

  const fetchQRCode = async () => {

    try {

      const token = localStorage.getItem("token");

const { data } = await axios.post(
  "http://localhost:7001/api/auth/2fa/setup",
  {},
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      console.log("2FA RESPONSE:", data);

      setResponse({
        qrCodeUrl: data.qrCodeUrl,
        secret: data.secret,
      });

    } catch (error) {

      console.log(error);

    }
  };

 useEffect(() => {
  if (hasFetched.current) return;

  hasFetched.current = true;

  fetchQRCode();
}, []);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "400px",
          textAlign: "center",
          boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >

        <h2
  style={{
    fontSize: "30px",
    fontWeight: "600",
    fontFamily: "Playfair, serif",
    marginBottom: "20px",
    color: "#222",
    textAlign: "center",
  }}
>
  Turn on 2FA Verification
</h2>

        <hr />

        <p>
          Scan the QR code below with your authenticator app
        </p>

        {
          response.qrCodeUrl && (
            <img
              src={response.qrCodeUrl}
              alt="2FA QR Code"
              width="250"
            />
          )
        }

        <h3>OR</h3>

        <input
          type="text"
          value={response.secret}
          readOnly
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <button
  onClick={() => navigate("/verify-2fa")}
  style={{
    width: "100%",
    padding: "12px",
    backgroundColor: "#374151",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
  }}
>
  Continue
</button>
      </div>
    </div>
  );
};

export default TwoFASetup;