import { useState } from "react";
import { motion } from "framer-motion";
import { Check, PenLine, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../Components/Button";


const benefits = [
    "A beautiful home for your ideas",
    "Save stories for a slower day",
    "Meet readers who get it",
];

export default function RegisterPage() {
    const navigate = useNavigate();

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Register user
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch("http://localhost:3000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.username,
                    email: formData.email,
                    password: formData.password,
                    phone: formData.phone,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Registration failed"
                );
            }

            console.log("Registration successful:", data);

            // Save username
            sessionStorage.setItem("username", data.user.name);
            sessionStorage.setItem("user_id", data.user.id);

            setSubmitted(true);

            // Navigate to dashboard
                navigate("/dashboard");


        } catch (error) {
            console.error("Registration error:", error);

            setError(error.message || "Something went wrong");

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="auth-page page-width register-page">

            {/* LEFT SIDE */}
            <motion.div
                className="auth-aside register-aside"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <span className="auth-aside__mark">
                    <Sparkles size={27} />
                </span>

                <p className="eyebrow">
                    Begin your chapter
                </p>

                <h1>
                    Make room for
                    <br />
                    your <em>voice.</em>
                </h1>

                <p>
                    A thoughtful space for your thoughts,
                    however fully formed they are.
                </p>

                <ul className="benefit-list">
                    {benefits.map((benefit) => (
                        <li key={benefit}>
                            <span>
                                <Check size={14} />
                            </span>

                            {benefit}
                        </li>
                    ))}
                </ul>

                <span className="aside-pencil">
                    <PenLine size={37} />
                </span>
            </motion.div>


            {/* REGISTER FORM */}
            <motion.form
                className="auth-card"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 }}
            >

                <div className="auth-card__heading">

                    <p className="eyebrow">
                        Create your account
                    </p>

                    <h2>
                        Start something good.
                    </h2>

                    <p>
                        Already a member?{" "}
                        <Link to="/login">
                            Sign in instead
                        </Link>
                    </p>

                </div>


                {/* SUCCESS */}
                {submitted ? (
                    <div className="form-success">

                        <span>
                            <Check size={26} />
                        </span>

                        <h2>
                            Welcome to Blogify.
                        </h2>

                        <p>
                            Your account has been created.
                            Redirecting to your dashboard...
                        </p>

                    </div>
                ) : (
                    <>
                        {/* ERROR */}
                        {error && (
                            <div
                                style={{
                                    marginBottom: "18px",
                                    padding: "12px",
                                    border: "1px solid #f0c7c0",
                                    background: "#fff6f4",
                                    color: "#c95745",
                                    fontSize: "12px",
                                    borderRadius: "3px",
                                }}
                            >
                                {error}
                            </div>
                        )}


                        {/* USERNAME */}
                        <label>
                            Your name

                            <input
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                placeholder="What should we call you?"
                            />
                        </label>


                        {/* EMAIL */}
                        <label>
                            Email address

                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                type="email"
                                placeholder="you@example.com"
                            />
                        </label>
                        {/* PHONE */}
                        <label>
                            Phone

                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                type="phone"
                                placeholder="1234567890"
                            />
                        </label>


                        {/* PASSWORD */}
                        <label>
                            Create a password

                            <input
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                type="password"
                                placeholder="At least 8 characters"
                                minLength={8}
                            />
                        </label>


                        {/* TERMS */}
                        <label className="check-label">

                            <input
                                required
                                type="checkbox"
                            />

                            <span>
                                I agree to the terms and privacy
                                policy.
                            </span>

                        </label>


                        {/* SUBMIT */}
                        <Button
                            title={
                                loading
                                    ? "Creating account..."
                                    : "Create my account"
                            }
                            type="submit"
                            className="button--wide"
                        />

                    </>
                )}

            </motion.form>

        </section>
    );
}

