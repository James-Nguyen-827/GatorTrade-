import React from 'react';
import './navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
            <div className="container">
                <a className="navbar-brand fw-semibold me-4" href="/">SFSU Marketplace</a>
                <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item px-1">
                            <a className="nav-link rounded px-3" href="/">Home</a>
                        </li>

                        <li className="nav-item px-1">
                            <a className="nav-link rounded px-3" href="/about">About</a>
                        </li>


                    </ul>
                    <button className="btn btn-dark px-4 fw-500">Get started</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;