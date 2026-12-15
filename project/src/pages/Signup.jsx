
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Signup() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [currentImage, setCurrentImage] = useState(0);

    const navigate = useNavigate();

    const movieImages = [
        "https://images.hdqwalls.com/download/spiderman-outside-building-4k-ef-1280x720.jpg",
        "https://wallpaperaccess.com/full/1883645.jpg"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage(previous =>
                (previous + 1) % movieImages.length
            );
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const handleSignup = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:8081/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.text();

            if (!response.ok) {
                throw new Error(data);
            }

            alert("Account created successfully! Please login.");
            navigate("/login");

        } catch (err) {
            setError(err.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* Background slideshow */}
            <div className="background-slideshow">
                {movieImages.map((image, index) => (
                    <div
                        key={index}
                        className={`background-image ${
                            currentImage === index ? "active" : ""
                        }`}
                        style={{ backgroundImage: `url("${image}")` }}
                    />
                ))}
            </div>

            <div className="login-container">

                <div className="logo">
                    <h1>
                        <span style={{ color: "white" }}>CINE</span>
                        <span style={{ color: "#a855f7" }}>FLIX</span>
                    </h1>
                </div>

                <p className="tagline">YOUR MOVIE DESTINATION</p>

                <div className="login-card">

                    <h2>Create Your Account</h2>

                    <form onSubmit={handleSignup}>

                        <div className="input-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        <div className="input-group">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <p style={{ color: "#ff6b6b" }}>{error}</p>
                        )}

                        <button
                            type="submit"
                            className="login-btn"
                            disabled={loading}
                        >
                            {loading ? "Creating Account..." : "Sign Up"}
                        </button>

                    </form>

                    <div className="signup">
                        Already have an account?
                        <Link to="/login"> Sign In</Link>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Signup;
