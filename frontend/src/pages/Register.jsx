
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      alert("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-brand-panel">
        <div className="auth-brand">
          <h1>CareerTrack<span>.</span></h1>
          <p>CAREER MANAGEMENT PLATFORM</p>
        </div>

        <div className="auth-brand-content">
          <span className="auth-tag">START YOUR JOURNEY</span>
          <h2>Every opportunity begins with a plan.</h2>
          <p>
            Create your account and organize applications,
            interviews and career opportunities in one place.
          </p>

          <div className="auth-decoration">
            <div className="auth-orbit orbit-one"></div>
            <div className="auth-orbit orbit-two"></div>
            <div className="auth-center-icon">✦</div>
          </div>
        </div>

        <p className="auth-footer">© 2026 CareerTrack. All rights reserved.</p>
      </div>

      <div className="auth-form-panel">
        <form className="auth-form" onSubmit={handleRegister}>
          <div className="auth-mobile-brand">CareerTrack<span>.</span></div>

          <span className="auth-welcome">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">
            Enter your details to join CareerTrack.
          </p>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
            <span>→</span>
          </button>

          <p className="auth-register">
            Already have an account?
            <span onClick={() => navigate("/login")}> Sign in</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
