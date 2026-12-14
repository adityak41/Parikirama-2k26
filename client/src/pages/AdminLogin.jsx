import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_BASE from "../config/apiBase";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API_BASE}/api/vairagi/login`,
        formData
      );

      localStorage.setItem("adminToken", res.data.token);
      navigate("/vairagi/dashboard");

    } catch {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="page">
      <div className="background-overlay" />
      <div className="content-layer container auth">
      <form
        onSubmit={handleLogin}
        className="auth__card"
      >
        <h2 className="auth__title">Admin Login ⚔️</h2>

        <div className="stack">
          <input
            name="username"
            placeholder="Username"
            className="field"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="field"
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn-primary">
            Login
          </button>
        </div>
      </form>
      </div>
    </div>
  );
}