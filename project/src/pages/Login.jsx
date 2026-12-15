
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Login.css';

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [currentImage, setCurrentImage] = useState(0);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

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

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:8081/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );
            const data = await response.text();

            if (!response.ok) {
                throw new Error(data);
            }

            const user = JSON.parse(data);

            // Store user details, not the password
            localStorage.setItem("loggedInUser", JSON.stringify(user));

            //     alert("Login successful!");

            navigate("/home");

        } catch (err) {
            setError(
                typeof err.message === "string"
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="background-slideshow">
                {movieImages.map((image, index) => (
                    <div
                        key={index}
                        className={`background-image ${currentImage === index ? "active" : ""
                            }`}
                        style={{ backgroundImage: `url("${image}")` }}
                    />
                ))}
            </div>

            <div className="login-container">

                <div className="logo">
                    <svg viewBox="0 0 320 80">
                        <defs>
                            <path
                                id="logoCurve"
                                d="M 20 55 Q 160 30 300 55"
                            />
                        </defs>

                        <text fontSize="34" fontWeight="800" letterSpacing="2">
                            <textPath
                                href="#logoCurve"
                                startOffset="50%"
                                textAnchor="middle"
                            >
                                <tspan fill="white">CINE</tspan>
                                <tspan fill="#a855f7">FLIX</tspan>
                            </textPath>
                        </text>
                    </svg>
                </div>

                <p className="tagline">YOUR MOVIE DESTINATION</p>

                <div className="login-card">

                    <h2>Welcome to Cineflix</h2>

                    <form onSubmit={handleLogin}>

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

                            <div className="password-field">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                                <button
                                    type="button"
                                    className="toggle-password"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <div className="form-options">
                            <label className="remember">
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <a href="#forgot">Forgot password?</a>
                        </div>

                        {error && (
                            <p style={{ color: "#ff6b6b" }}>{error}</p>
                        )}

                        <button
                            type="submit"
                            className="login-btn"
                            disabled={loading}
                        >
                            {loading ? "Signing In..." : "Sign In"}
                        </button>

                        <div className="social-login">
                            <div className="social-divider">
                                <span>OR</span>
                            </div>

                         
<div className="social-buttons">

    <button
        type="button"
        className="social-btn"
        onClick={() => {
            window.location.href =
                "http://localhost:8081/oauth2/authorization/google";
        }}
    >
        <svg
            width="20"
            height="20"
            viewBox="0 0 48 48"
            aria-hidden="true"
        >
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.91c-.58 2.96-2.26 5.48-4.73 7.18l7.72 6C44.4 37.98 46.98 31.93 46.98 24.55z"/>
            <path fill="#FBBC05" d="M10.54 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.28-3.13.79-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.54 2.56 10.78l7.98-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.72-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
        </svg>
        <span>Google</span>
    </button>

    <span className="social-separator">|</span>

    <button
        type="button"
        className="social-btn"
        onClick={() => {
            window.location.href =
                "http://localhost:8081/oauth2/authorization/github";
        }}
    >
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9z"/>
        </svg>
        <span>GitHub</span>
    </button>

</div>
  
                        </div>

                    </form>

                    <div className="signup">
                        Don't have an account?
                        <Link to="/signup"> Sign Up</Link>
                    </div>

                </div>

                <p className="footer">
                    © 2026 CINEFLIX. ALL RIGHTS RESERVED.
                </p>

            </div>
        </div>
    );
}

export default Login;
