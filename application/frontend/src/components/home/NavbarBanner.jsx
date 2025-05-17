/**
 * Navbar Banner Component
 * Displays the SFSU project information banner at the top of the navbar
 * 
 * @component
 * @author Team 3
 * @version 1.0.0
 */

import React from 'react';
import PropTypes from 'prop-types';

const NavbarBanner = ({ className }) => (
    <div className={`navbar-banner ${className || ''}`}>
        <div className="banner-text">
            SFSU Software Engineering Project CSC 648-848, Spring 2025. For Demonstration Only
        </div>
        <div className="banner-text">
            CSC 648/848 Spring 2025 Team 3
        </div>
    </div>
);

NavbarBanner.propTypes = {
    className: PropTypes.string
};

export default NavbarBanner; 