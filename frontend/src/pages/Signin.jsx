import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext"; // ✅ correct path!

const Signin = () => {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:3001/api/auth/login", form);
      login(res.data); // ✅ Save user info
      alert("Login successful!");
      navigate("/");
      window.location.reload(); // ✅ refresh page to update nav links immediately
    } catch (err) {
      console.error(err);
      setError("Login failed. Please check your email and password.");
    }
  };

  const styles = {
    form: {
      maxWidth: "400px",
      margin: "50px auto",
      padding: "30px",
      backgroundColor: "#f4f4f4",
      borderRadius: "8px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },
    input: {
      padding: "10px",
      fontSize: "1rem",
      borderRadius: "5px",
      border: "1px solid #ccc",
    },
    button: {
      padding: "10px",
      fontSize: "1.1rem",
      backgroundColor: "#fc0845",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      transition: "background-color 0.2s",
    },
    error: {
      color: "red",
      textAlign: "center",
    },
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={{ textAlign: "center" }}>Sign In</h2>
      {error && <p style={styles.error}>{error}</p>}
      <input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
        style={styles.input}
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        style={styles.input}
        required
      />
      <button type="submit" style={styles.button}>
        Sign In
      </button>
    </form>
  );
};

export default Signin;










