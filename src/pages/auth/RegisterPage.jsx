import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  Eye,
  EyeOff,
  UserPlus,
} from "lucide-react";

import {
  registerRequest,
} from "../../api/authApi";

import {
  getApiError,
} from "../../utils/getApiError";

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

    const [acceptedTerms, setAcceptedTerms] =
  useState(false);

  const handleChange = (event) => {

    const {
      name,
      value,
    } = event.target;

    setForm((current) => ({

      ...current,

      [name]: value,

    }));

    setError("");

    setSuccess("");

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

    if (
      !/^[6-9]\d{9}$/.test(
        form.phoneNumber
      )
    ) {
      return "Enter a valid 10-digit mobile number";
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


    if (!acceptedTerms) {
  return "Please accept the Terms & Conditions.";
}
    return null;

  };

  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();

    const validation =
      validate();

    if (validation) {

      setError(validation);

      return;

    }

    try {

      setLoading(true);

      setError("");

      setSuccess("");

      await registerRequest({

        fullName:
          form.fullName.trim(),

        email:
          form.email.trim(),

        phoneNumber:
          form.phoneNumber.trim(),

        password:
          form.password,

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

      }, 1800);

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
        <main className="login-page">

      <section className="login-panel">

        <div className="login-brand">

          <span className="login-brand-mark">
            S
          </span>

          <span>
            ShopSphere AI
          </span>

        </div>

        <div className="login-heading">

          <span className="login-eyebrow">
            CREATE ACCOUNT
          </span>

        <h1>
  Create your account.
</h1>
          <p>
           Create your ShopSphere account to
discover products, receive AI-powered
recommendations, track orders, and
enjoy a seamless shopping experience.
          </p>

        </div>

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >
          <div className="register-row">

  <label className="form-field">

    <span>
      Full Name
    </span>

    <input
      type="text"
      name="fullName"
      value={form.fullName}
      onChange={handleChange}
      placeholder="John Doe"
      autoComplete="name"
    />

  </label>

  <label className="form-field">

    <span>
      Phone Number
    </span>

    <input
      type="text"
      name="phoneNumber"
      value={form.phoneNumber}
      onChange={handleChange}
      placeholder="9876543210"
      autoComplete="tel"
    />

  </label>

</div>

<label className="form-field">

  <span>
    Email Address
  </span>

  <input
    type="email"
    name="email"
    value={form.email}
    onChange={handleChange}
    placeholder="you@example.com"
    autoComplete="email"
  />

</label>

         <div className="register-row">

  <label className="form-field">

    <span>
      Password
    </span>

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
        placeholder="Create a password"
        autoComplete="new-password"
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
        value={form.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm password"
        autoComplete="new-password"
      />

      <button
        type="button"
        className="password-toggle"
        onClick={() =>
          setShowConfirmPassword(
            (current) => !current
          )
        }
        aria-label={
          showConfirmPassword
            ? "Hide password"
            : "Show password"
        }
      >
        {showConfirmPassword ? (
          <EyeOff size={19} />
        ) : (
          <Eye size={19} />
        )}
      </button>

    </div>

  </label>

</div>

{error && (
  <div
    className="login-error"
    role="alert"
  >
    {error}
  </div>
)}

{success && (
  <div
    className="register-success"
    role="alert"
  >
    {success}
  </div>
)}

<label className="terms-checkbox">

  <input
    type="checkbox"
    checked={acceptedTerms}
    onChange={(event) =>
      setAcceptedTerms(event.target.checked)
    }
  />

  <span>
    I agree to the{" "}

    <a
      href="#"
      onClick={(event) =>
        event.preventDefault()
      }
    >
      Terms & Conditions
    </a>

    {" "}and{" "}

    <a
      href="#"
      onClick={(event) =>
        event.preventDefault()
      }
    >
      Privacy Policy
    </a>

  </span>

</label>

<button
  className="login-submit"
  type="submit"
  disabled={loading}
>

  <span>
    {loading
      ? "Creating Account..."
      : "Create Account"}
  </span>

  {!loading && (
    <UserPlus size={19} />
  )}

</button>

<p className="login-register-link">

  Already have an account?

  <Link to="/login">
    Sign In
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

            <span>
              AI
            </span>

          </div>

        </div>

        <div className="visual-copy">

          <span>
            SHOPSPHERE INTELLIGENCE
          </span>

          <h2>
            Your shopping journey
starts here.
          </h2>

        </div>

      </section>

    </main>

  );

}

export default RegisterPage;