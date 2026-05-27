import LoginForm from "../components/LoginForm";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

 const handleLoginSuccess = (userData) => {
  console.log("LOGIN SUCCESS:", userData);

  localStorage.setItem("token", userData.token);

  navigate("/setup-2fa");
};

  return <LoginForm onLoginSuccess={handleLoginSuccess} />;
};

export default LoginPage;