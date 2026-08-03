import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  UserPlus,
} from "lucide-react";

import { registerRequest } from "../../api/authApi";
import { getApiError } from "../../utils/getApiError";

import "./RegisterPage.css";

function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  const validate = () => {
    if (!form.fullName.trim()) {
      return "Full name is required";
    }

    if (!form.email.trim()) {
      return "Email is required";
    }

    if (!form.phoneNumber.trim()) {
      return "Phone number is required";
    }

    if (!form.password) {
      return "Password is required";
    }

    if (form.password.length < 8) {
      return "Password must be at least 8 characters";
    }

    if (!form.confirmPassword) {
      return "Confirm password is required";
    }

    if (
      form.password !==
      form.confirmPassword
    ) {
      return "Passwords do not match";
    }

    return null;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validation = validate();

    if (validation) {
      setError(validation);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await registerRequest({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phoneNumber:
          form.phoneNumber.trim(),
        password: form.password,
        confirmPassword:
          form.confirmPassword,
      });

      setSuccess(
        "Registration successful! Redirecting to login..."
      );

      setTimeout(() => {
        navigate("/login", {
          replace: true,
        });
      }, 1500);
    } catch (error) {
      setError(
        getApiError(
          error,
          "Registration failed"
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">

      <section className="register-panel">

        <div className="register-brand">
          <span className="register-brand-mark">
            S
          </span>

          <span>ShopSphere AI</span>
        </div>

        <div className="register-heading">

          <span className="register-eyebrow">
            CREATE ACCOUNT
          </span>

          <h1>
            Join ShopSphere.
          </h1>

          <p>
            Create your customer account
            and start shopping smarter.
          </p>

        </div>

        <form
          className="register-form"
          onSubmit={handleSubmit}
        >

          <label className="form-field">
            <span>Full Name</span>

            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="John Doe"
            />
          </label>

          <label className="form-field">
            <span>Email</span>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
          </label>

          <label className="form-field">
            <span>Phone Number</span>

            <input
              type="text"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              placeholder="9876543210"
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
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(
                    (current) => !current
                  )
                }
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>

            </div>

          </label>

          <label className="form-field">

            <span>
              Confirm Password
            </span>

            <div className="password-field">

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                value={
                  form.confirmPassword
                }
                onChange={handleChange}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(
                    (current) => !current
                  )
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>

            </div>

          </label>

          {error && (
            <div className="register-error">
              {error}
            </div>
          )}

          {success && (
            <div className="register-success">
              {success}
            </div>
          )}

          <button
            className="register-submit"
            disabled={loading}
          >

            <span>
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </span>

            {!loading && (
              <UserPlus size={18} />
            )}

          </button>

          <p className="register-footer">

            Already have an account?

            <Link to="/login">
              Sign In
            </Link>

          </p>

        </form>

      </section>

      <section className="register-visual">

        <div className="visual-copy">

          <span>
            SHOPSPHERE AI
          </span>

          <h2>
            Your intelligent
            shopping experience
            begins here.
          </h2>

        </div>

      </section>

    </main>
  );
}

export default RegisterPage;
