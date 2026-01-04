import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../CustomHooks/Toggle/useTheme";
function Header() {
    const cartItems = useSelector((state) => state.cart);
    const cartCount = cartItems.length;

    const { theme, toggleTheme } = useTheme();

    return (
        <>
            <nav
                className={`navbar navbar-expand-lg ${theme === "dark"
                    ? "navbar-dark bg-dark"
                    : "navbar-light bg-body-tertiary"
                    }`}
            >
                <div className="container-fluid h-100 px-5">

                    {/* Brand */}
                    <Link className="navbar-brand" to="/">
                        Navbar
                    </Link>

                    {/* Toggle button */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNavDropdown"
                        aria-controls="navbarNavDropdown"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Menu */}
                    <div
                        className="collapse navbar-collapse"
                        id="navbarNavDropdown"
                    >
                        <ul className="navbar-nav me-auto">

                            <li className="nav-item">
                                <Link className="nav-link" to="/home">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/products">
                                    Products
                                </Link>
                            </li>

                            <li className="nav-item position-relative">
                                <Link className="nav-link" to="/cart">
                                    Cart
                                    <sup
                                        style={{
                                            backgroundColor: "gray",
                                            color: "white",
                                            borderRadius: "50%",
                                            padding: "2px 6px",
                                            fontSize: "12px",
                                            marginLeft: "4px",
                                        }}
                                    >
                                        {cartCount}
                                    </sup>
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/userform">
                                    UserForm
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/users">
                                    UserList
                                </Link>
                            </li>
                        </ul>

                        {/* 🌗 THEME TOGGLE BUTTON */}
                        <button
                            className="btn btn-outline-secondary"
                            onClick={toggleTheme}
                        >
                            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                        </button>
                    </div>

                </div>
            </nav>
        </>
    );
}

export default Header;
