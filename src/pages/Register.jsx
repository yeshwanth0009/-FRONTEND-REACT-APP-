import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "CITIZEN",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await registerUser(form);
      alert("Registered successfully");
      navigate("/login");
    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "560px" }}>
      <div className="official-card">
        <h2 className="section-heading">Portal Registration</h2>
        <p className="section-text">Register to access the role-based constitutional portal.</p>

        <form onSubmit={handleRegister} className="mt-4">
          <input
            type="text"
            name="name"
            className="form-control mb-3"
            placeholder="Enter name"
            value={form.name}
            onChange={handleChange}
            required
          />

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

          <select
            name="role"
            className="form-select mb-3"
            value={form.role}
            onChange={handleChange}
          >
            <option value="CITIZEN">Citizen</option>
            <option value="EDUCATOR">Educator</option>
            <option value="ADMIN">Admin</option>
            <option value="LEGAL_EXPERT">Legal Expert</option>
          </select>

          <button className="btn official-btn-dark w-100">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;