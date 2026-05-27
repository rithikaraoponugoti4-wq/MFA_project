import React from "react";
import { useNavigate } from "react-router-dom";
import TwoFaVerification from "../components/TwoFaVerification";

const Verify2FAPage = () => {
  const navigate = useNavigate();

  const handleVerification = (data) => {
    if (data) {
      navigate("/home");
    }
  };

  const handle2FAReset = (data) => {
    if (data) {
      navigate("/setup-2fa");
    }
  };

  return (
    <div>
      <TwoFaVerification
        onVerifySuccess={handleVerification}
        onResetSuccess={handle2FAReset}
      />
    </div>
  );
};

export default Verify2FAPage;