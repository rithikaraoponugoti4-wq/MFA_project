import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, register } from "../service/authApi";
import axios from "axios";
import { useSession } from "../context/SessionContext";

const LoginForm = ( { onLoginSuccess } ) => {
    const [isRegister, setIsRegister] = useState(false);
    const navigate = useNavigate();
    const { login } = useSession();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");


const handleLogin = async (e) => {
  e.preventDefault();

  const res = await fetch("http://localhost:7001/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      password,
    }),
  });

  const data = await res.json();

  console.log("LOGIN RESPONSE:", data);

  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  if (data.isMfaActive) {
    navigate("/verify-2fa");
  } else {
    navigate("/setup-2fa");
  }
};

   const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
        setError("Passwords do not match");
        setMessage("");
        return;
    }

    try {
        const response = await register(username, password);

        setMessage("Registration Successful");
        setError("");

        console.log(response.data);

    } catch (err) {
        setError("Registration Failed");
        console.log(err);
    }
};
    const handleRegisterToggle = () => {
        setIsRegister(!isRegister);
        setError("");
        setMessage("");
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
            <form onSubmit={isRegister ? handleRegister : handleLogin}
                className="bg-white/90 rounded-xl shadow-lg w-full max-w-sm"
            >
                <div className="pt-6">
                    <h2 className="text-3xl text-center font-light text-gray-700">
                        {isRegister ? "Create Account" : "Login"}
                    </h2>
                </div>

                <hr className="text-gray-200 mt-6 mb-6" />

                <p className="text-center text-gray-600 text-lg font-light px-4">
                    {isRegister
                        ? "Create your account to get started."
                        : "Welcome back! Please login to your account."}
                </p>

                <div className="p-6">
                    <div className="mb-4">
                        <label className="text-gray-600 text-sm">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full p-2 border rounded-md mt-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
                            placeholder="Enter your username"
                            required />
                    </div>

                    <div className="mb-4">
                        <label className="text-gray-600 text-sm">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-2 border rounded-md mt-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
                            placeholder="Enter your Password"
                            required />
                    </div>

                    {isRegister && (
                        <div className="mb-4">
                            <label className="text-gray-600 text-sm">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full p-2 border rounded-md mt-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
                                placeholder="Enter your Password Again"
                                required />
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-md hover:opacity-90"
                    >
                        {isRegister ? "Create Account" : "Login"}
                    </button>

                    {message && (
                        <p className="text-green-600 text-center mt-3 font-medium">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p className="text-red-500 text-center mt-3 font-medium">
                            {error}
                        </p>
                    )}

                    <p className="mt-4 text-center text-gray-600">
                        {isRegister
                            ? "Already have an account?"
                            : "Don't have an account?"}

                        <button
                            type="button"
                            onClick={() => {
                                handleRegisterToggle();
                                setMessage("");
                                setError("");
                            } }
                            className="text-purple-600 ml-1 font-medium"
                        >
                            {isRegister ? "Login" : "Create Account"}
                        </button>
                    </p>
                </div>
            </form>
        </div>
    );
}

export default LoginForm;