import React from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../features/auth/hooks/useAuth";
import "./navbar.scss";

const Navbar = () => {
    const { user, handleLogout } = useAuth();
    const navigate = useNavigate();

    const onLogout = async () => {
        await handleLogout();
        navigate("/");
    };

    const initial = user?.username?.trim()?.charAt(0) || user?.email?.trim()?.charAt(0) || "U";

    return (
        <header className="app-navbar">
            <div className="app-navbar__inner">
                <Link to="/" className="app-navbar__brand">
                    <span className="app-navbar__brand-dot" aria-hidden="true" />
                    Interview<span>AI</span>
                </Link>

                {user ? (
                    <>
                        <nav className="app-navbar__links" aria-label="Main navigation">
                            <NavLink
                                to="/"
                                end
                                className={({ isActive }) =>
                                    `app-navbar__link ${isActive ? "app-navbar__link--active" : ""}`
                                }
                            >
                                Planner
                            </NavLink>
                            <NavLink
                                to="/profile"
                                className={({ isActive }) =>
                                    `app-navbar__link ${isActive ? "app-navbar__link--active" : ""}`
                                }
                            >
                                My Profile
                            </NavLink>
                        </nav>

                        <div className="app-navbar__actions">
                            <Link to="/profile" className="app-navbar__user" title="View My Profile">
                                <span className="app-navbar__avatar">{initial}</span>
                                <span className="app-navbar__user-name">{user.username}</span>
                            </Link>
                            <button
                                type="button"
                                onClick={onLogout}
                                className="app-navbar__btn app-navbar__btn--danger"
                            >
                                Logout
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="app-navbar__actions">
                        <Link to="/login" className="app-navbar__btn app-navbar__btn--ghost">
                            Login
                        </Link>
                        <Link to="/register" className="app-navbar__btn app-navbar__btn--primary">
                            Register
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;
