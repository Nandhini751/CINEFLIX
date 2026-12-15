
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("loggedInUser"));
        } catch {
            return null;
        }
    });

    const [isEditing, setIsEditing] = useState(false);
    const [formName, setFormName] = useState(user?.name || "");
    const [formEmail, setFormEmail] = useState(user?.email || "");
    const [saving, setSaving] = useState(false);
    const [editError, setEditError] = useState("");
    const [editSuccess, setEditSuccess] = useState("");

    if (!user) {
        return (
            <div className="profile-page">
                <div className="profile-empty">
                    <h2>Profile unavailable</h2>
                    <p>Please log in to view your account.</p>
                    <button onClick={() => navigate("/login")}>
                        Go to Login
                    </button>
                </div>
            </div>
        );
    }

    const initial = user.name?.trim()?.charAt(0).toUpperCase() || "C";

    const handleProfileUpdate = async (e) => {
        e.preventDefault();

        setSaving(true);
        setEditError("");
        setEditSuccess("");

        try {
            const response = await fetch(
                `http://localhost:8081/api/auth/profile/${user.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: formName,
                        email: formEmail
                    })
                }
            );

            const data = await response.text();

            if (!response.ok) {
                throw new Error(data);
            }

            const updatedUser = JSON.parse(data);

            setUser(updatedUser);

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(updatedUser)
            );

            setIsEditing(false);
            setEditSuccess("Profile updated successfully!");

        } catch (error) {
            setEditError(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="profile-page">
            <div className="profile-content">

                <div className="profile-heading">
                    <div>
                        <p className="profile-eyebrow">
                            CINIFLIX ACCOUNT
                        </p>
                        <h1>My Profile</h1>
                        <p className="profile-heading-text">
                            Manage your personal account information.
                        </p>
                    </div>

                    <button
                        className="profile-back-btn"
                        onClick={() => navigate("/")}
                    >
                        ← Back to Home
                    </button>
                </div>

                <div className="profile-main-card">

                    <div className="profile-cover">
                        <span className="cover-glow"></span>
                        <span className="cover-label">
                            YOUR CINIFLIX SPACE
                        </span>
                    </div>

                    <div className="profile-main-info">
                        <div className="profile-avatar">
                            {initial}
                        </div>

                        <div className="profile-user-heading">
                            <h2>{user.name}</h2>
                            
                            <span className="member-badge">
                                ✦ CINIFLIX MEMBER
                            </span>
                        </div>
                    </div>

                    <div className="profile-divider"></div>

                    <div className="profile-section-title">
                        <h3>Personal Information</h3>
                        <p>Your account details</p>
                    </div>

                    {isEditing ? (

                        <form
                            className="profile-edit-form"
                            onSubmit={handleProfileUpdate}
                        >
                            <label>Full Name</label>

                            <input
                                type="text"
                                value={formName}
                                onChange={(e) =>
                                    setFormName(e.target.value)
                                }
                                required
                            />

                            <label>Email Address</label>

                            <input
                                type="email"
                                value={formEmail}
                                onChange={(e) =>
                                    setFormEmail(e.target.value)
                                }
                                required
                            />

                            {editError && (
                                <p className="profile-error">
                                    {editError}
                                </p>
                            )}

                            <div className="profile-actions">
                                <button
                                    type="submit"
                                    className="edit-profile-btn"
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>

                                <button
                                    type="button"
                                    className="profile-home-btn"
                                    onClick={() => {
                                        setFormName(user.name);
                                        setFormEmail(user.email);
                                        setEditError("");
                                        setIsEditing(false);
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>

                    ) : (

                        <>
                            <div className="profile-info-grid">

                                <div className="profile-info-box">
                                    <span className="info-icon">👤</span>
                                    <div>
                                        <label>Full Name</label>
                                        <p>{user.name}</p>
                                    </div>
                                </div>

                                <div className="profile-info-box">
                                    <span className="info-icon">✉</span>
                                    <div>
                                        <label>Email Address</label>
                                        <p>{user.email}</p>
                                    </div>
                                </div>

                                <div className="profile-info-box">
                                    <span className="info-icon">🛡</span>
                                    <div>
                                        <label>Account Role</label>
                                        <p>{user.role || "USER"}</p>
                                    </div>
                                </div>

                                <div className="profile-info-box">
                                    <span className="info-icon">🎬</span>
                                    <div>
                                        <label>Membership</label>
                                        <p>Active Member</p>
                                    </div>
                                </div>

                            </div>

                            <div className="profile-actions">
                                <button
                                    className="edit-profile-btn"
                                    onClick={() => {
                                        setFormName(user.name);
                                        setFormEmail(user.email);
                                        setEditError("");
                                        setEditSuccess("");
                                        setIsEditing(true);
                                    }}
                                >
                                    ✎ Edit Profile
                                </button>
                            </div>
                        </>
                    )}

                    {editSuccess && (
                        <p className="profile-success">
                            {editSuccess}
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Profile;
