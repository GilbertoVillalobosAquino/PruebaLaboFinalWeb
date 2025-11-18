import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./utils/api.js";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post("/signin", { email, password });
      localStorage.setItem("token", response.data.token);
      alert("Login successful!");
      navigate("/customers"); // Redirige a la lista de clientes
    } catch (err) {
      setError(err.response?.data?.message || "Algo salió mal");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Login</button>
      {error && <p>{error}</p>}
    </form>
  );
};

export default Login;