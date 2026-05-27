import { createBrowserRouter } from "react-router-dom";
import LoginForm from "./pages/LoginPage";
import Setup2FAPage from "./pages/Setup2FAPage";
import Verify2FAPage from "./pages/Verify2FAPage";
import HomePage from "./pages/HomePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginForm />,
  },
  {
    path: "/login",
    element: <LoginForm />,
  },
  {
    path: "/setup-2fa",
    element: <Setup2FAPage />,
  },
  {
    path: "/verify-2fa",
    element: <Verify2FAPage />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },
]);

export default router;