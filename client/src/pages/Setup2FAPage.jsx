import TwoFASetup from "../components/TwoFASetup";
import React from "react";
import { useNavigate } from "react-router-dom";

const Setup2FAPage = () => {
  const navigate = useNavigate();
  const hansleSetupComplete = () => {
    navigate("/verify-2fa");
  };
  return <TwoFASetup onSetupComplete={hansleSetupComplete} />;
};

export default Setup2FAPage;