import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(form);
      const role = res.data.role;

      if (role === "ADMIN") navigate("/admin");
      else if (role === "EDUCATOR") navigate("/educator");
      else if (role === "LEGAL_EXPERT") navigate("/legal");
      else navigate("/citizen");
    } catch (error) {
      alert("Login failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "560px" }}>
      <div className="official-card">
        <h2 className="section-heading">Portal Login</h2>
        <p className="section-text">Sign in to access your role-based constitutional portal.</p>

        <form onSubmit={handleLogin} className="mt-4">
          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button className="btn official-btn-dark w-100">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;