import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const signup = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", form);
      alert("Account created successfully");
      navigate("/");
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <div className="mobile">
      <div className="hero">
        <h1>Join TaskPlanet</h1>
        <p>Create your social profile</p>
      </div>

      <form className="auth-card" onSubmit={signup}>
        <h2>Create Account 🌱</h2>

        <input
          placeholder="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button>Signup</button>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;