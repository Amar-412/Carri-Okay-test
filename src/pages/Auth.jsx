import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth, ROLES } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import "./Auth.css";

const initialFormData = {
  name: "",
  email: "",
  password: "",
  role: ROLES.USER,
};

function Auth() {
  const [mode, setMode] = useState("sign-in");
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState("");

  const { login, register, isAuthenticated, role } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  useEffect(() => {
    if (isAuthenticated) {
      const redirect = from || (role === ROLES.ADMIN ? "/admin" : "/dashboard");
      navigate(redirect, { replace: true });
    }
  }, [isAuthenticated, role, from, navigate]);

  const toggle = () => {
    setMode((prev) => (prev === "sign-in" ? "sign-up" : "sign-in"));
    setError("");
    setFormData(initialFormData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const result = login(formData.email, formData.password);

    if (result.success) {
      const redirect = from || (result.user.role === ROLES.ADMIN ? "/admin" : "/dashboard");
      navigate(redirect, { replace: true });
    } else {
      setError(result.error || "Invalid email or password");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    const result = register({
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
      role: formData.role,
    });

    if (result.success) {
      setMode("sign-in");
      setFormData((prev) => ({
        ...initialFormData,
        email: prev.email.trim(),
        password: "",
      }));
    } else {
      setError(result.error || "Registration failed");
    }
  };

  return (
    <div className={`auth-container ${mode} ${theme}`}>
      <div className="auth-row">
        {/* SIGN UP */}
        <div className="auth-col auth-align-center auth-flex-col sign-up">
          <div className="auth-form-wrapper auth-align-center">
            <form className="auth-form sign-up" onSubmit={handleRegister}>
              <div className="auth-input-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="auth-input-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="auth-input-group">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
              </div>
              <div className="auth-input-group">
                <select name="role" value={formData.role} onChange={handleChange}>
                  <option value={ROLES.USER}>User</option>
                  <option value={ROLES.ADMIN}>Admin</option>
                </select>
              </div>
              {error && <p className="auth-error-msg">{error}</p>}
              <button type="submit">Sign up</button>
              <p>
                Already have an account?{" "}
                <span onClick={toggle} className="auth-pointer">
                  Sign in here
                </span>
              </p>
            </form>
          </div>
        </div>

        {/* SIGN IN */}
        <div className="auth-col auth-align-center auth-flex-col sign-in">
          <div className="auth-form-wrapper auth-align-center">
            <form className="auth-form sign-in" onSubmit={handleLogin}>
              <div className="auth-input-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="auth-input-group">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              {error && <p className="auth-error-msg">{error}</p>}
              <button type="submit">Sign in</button>
              <p>
                Don't have an account?{" "}
                <span onClick={toggle} className="auth-pointer">
                  Sign up here
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>

      <div className="auth-content-row">
        <div className="auth-col auth-align-center auth-flex-col">
          <div className="auth-text sign-in">
            <h2>Welcome</h2>
          </div>
        </div>
        <div className="auth-col auth-align-center auth-flex-col">
          <div className="auth-text sign-up">
            <h2>Join with us</h2>
          </div>
        </div>
      </div>

      <div className="auth-back-home">
        <Link to="/">← Back to Home</Link>
      </div>
      
    </div>
  );
}

export default Auth;
