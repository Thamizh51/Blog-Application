import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Feather,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch("http://localhost:3000/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid username or password"
        );
      }
      const username = data?.username || data?.user?.username || email;
      sessionStorage.setItem("username", data.user.username);
      sessionStorage.setItem("user_id",data.user.id);
      setSubmitted(true);
      navigate("/dashboard");

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message || "Unable to connect to the server"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page page-width">

      {/* ================= LEFT SIDE ================= */}

      <motion.div
        className="auth-aside"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <span className="auth-aside__mark">
          <Feather size={28} />
        </span>

        <p className="eyebrow">
          Welcome back
        </p>

        <h1>
          Pick up where
          <br />
          your mind <em>left off.</em>
        </h1>

        <p>
          Your saved stories, reading list, and quiet
          corner are waiting for you.
        </p>

        <blockquote>
          “Blogify reminds me why I fell in love with
          reading online.”
          <span>— Jamie R.</span>
        </blockquote>
      </motion.div>

      {/* ================= LOGIN CARD ================= */}

      <motion.form
        className="auth-card"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.12 }}
      >

        {/* HEADING */}

        <div className="auth-card__heading">

          <p className="eyebrow">
            Sign in
          </p>

          <h2>
            Glad you’re here.
          </h2>

          <p>
            New to Blogify?{" "}
            <Link to="/register">
              Create an account
            </Link>
          </p>

        </div>

        {/* ================= SUCCESS ================= */}

        {submitted ? (

          <div className="form-success">

            <span>✓</span>

            <h2>
              You’re all set.
            </h2>

            <p>
              You have successfully signed in.
            </p>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmail("");
                setPassword("");
              }}
            >
              Sign in again
            </button>

          </div>

        ) : (

          <>
            {/* ================= USERNAME ================= */}

            <label>
              Email

              <input
                type="text"
                required
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Enter your email"
              />
            </label>

            {/* ================= PASSWORD ================= */}

            <label>
              Password

              <span className="password-field">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  required
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </span>
            </label>

            {/* ================= FORM OPTIONS ================= */}

            <div className="form-row">

              <label className="check-label">

                <input
                  type="checkbox"
                />

                <span>
                  Keep me signed in
                </span>

              </label>

              <a href="#forgot">
                Forgot password?
              </a>

            </div>

            {/* ================= ERROR ================= */}

            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}

            {/* ================= SIGN IN ================= */}

            <button
              type="submit"
              className="button button--wide"
              disabled={loading}
            >
              {loading
                ? "Signing in..."
                : "Sign in"}
            </button>

          </>
        )}

        {/* ================= DIVIDER ================= */}

        <div className="auth-divider">
          <span>
            or
          </span>
        </div>

        {/* ================= GOOGLE ================= */}

        <button
          type="button"
          className="provider-button"
          onClick={() => {
            console.log(
              "Google authentication coming soon"
            );
          }}
        >

          <span>
            G
          </span>

          Continue with Google

          <ArrowRight size={16} />

        </button>

      </motion.form>

    </section>
  );
}

