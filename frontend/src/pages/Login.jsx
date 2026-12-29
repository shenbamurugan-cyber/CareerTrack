
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard");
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
          <span className="auth-tag">YOUR CAREER, YOUR CONTROL</span>
          <h2>Organize your journey.<br />Build your future.</h2>
          <p>
            Manage job applications, track interviews and
            take control of your career journey in one place.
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
        <form className="auth-form" onSubmit={handleLogin}>
          <div className="auth-mobile-brand">CareerTrack<span>.</span></div>

          <span className="auth-welcome">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="auth-subtitle">
            Enter your details to continue your journey.
          </p>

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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            {loading ? "Signing in..." : "Sign In"}
            <span>→</span>
          </button>

          <p className="auth-register">
            Don't have an account?
            <span onClick={() => navigate("/register")}> Create account</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
