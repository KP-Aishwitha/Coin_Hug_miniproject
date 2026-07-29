import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      // Show success message and then navigate
      setMessage("Login successful!");
      localStorage.setItem("token", res.data.token);

      // Use a brief delay to allow the user to see the message
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (err) {
      // Display the error message from the server or a generic one
      setMessage(err.response.data.message || "Login failed");
    }
  };

  return (
    <div className="login-page">
      {" "}
      {/* Full-screen flex wrapper */}
      <div className="login-container">
        {" "}
        {/* Actual form box */}
        {message && <div className="message-box">{message}</div>}
        <form onSubmit={handleLogin}>
          <h2>Login</h2>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
          <p>
            Don’t have an account? <Link to="/signup">Signup here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
