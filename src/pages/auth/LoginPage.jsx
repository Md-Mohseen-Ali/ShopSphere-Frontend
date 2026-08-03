
import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import { Eye, EyeOff, LogIn } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { getApiError } from "../../utils/getApiError";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.email.trim()) {
      setError("Email is required");
      return;
    }

    if (!form.password) {
      setError("Password is required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const user = await login({
        email: form.email.trim(),
        password: form.password,
      });

      if (user.role === "ADMIN") {
        navigate("/admin", {
          replace: true,
        });
      } else {
        navigate("/", {
          replace: true,
        });
      }
    } catch (error) {
      setError(
        getApiError(
          error,
          "Unable to sign in"
        )
      );
    } finally {
      setLoading(false);
    }
  };

 return (
  <main className="login-page">
    <section className="login-panel">
      <div className="login-brand">
        <span className="login-brand-mark">
          S
        </span>

        <span>ShopSphere AI</span>
      </div>

      <div className="login-heading">
        <span className="login-eyebrow">
          WELCOME BACK
        </span>

        <h1>Enter your sphere.</h1>

        <p>
          Sign in to continue shopping,
          tracking orders and discovering
          products picked for you.
        </p>
      </div>

      <form
        className="login-form"
        onSubmit={handleSubmit}
      >
        <label className="form-field">
          <span>Email</span>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>

        <label className="form-field">
          <span>Password</span>

          <div className="password-field">
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() =>
                setShowPassword(
                  (current) => !current
                )
              }
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>
        </label>

        {error && (
          <div
            className="login-error"
            role="alert"
          >
            {error}
          </div>
        )}

        <button
          className="login-submit"
          type="submit"
          disabled={loading}
        >
          <span>
            {loading
              ? "Signing in..."
              : "Sign in"}
          </span>

          {!loading && (
            <LogIn size={19} />
          )}
        </button>

        <p className="login-register-link">
          Don't have an account?

          <Link to="/register">
            Create one
          </Link>
        </p>

      </form>
    </section>

    <section
      className="login-visual"
      aria-hidden="true"
    >
      <div className="sphere sphere-one" />
      <div className="sphere sphere-two" />

      <div className="visual-orbit">
        <div className="visual-core">
          <span>AI</span>
        </div>
      </div>

      <div className="visual-copy">
        <span>
          SHOPSPHERE INTELLIGENCE
        </span>

        <h2>
          Shopping that learns what
          matters to you.
        </h2>
      </div>
    </section>
  </main>
);
}

export default LoginPage;