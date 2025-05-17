/**
 * Navbar Banner Component
 * 
 * A simple banner component that displays project information at the top of the
 * navigation bar. The banner provides context about the project and its team.
 * 
 * Features:
 * - Displays project title and course information
 * - Shows team information
 * - Consistent styling across the application
 * - Responsive design
 * 
 * Styling:
 * - Light gray background for subtle distinction
 * - Small font size for secondary information
 * - Centered text alignment
 * - Consistent padding and spacing
 * 
 * @component
 * @requires react
 * @requires prop-types
 * 
 * @param {Object} props
 * @param {string} [props.className] - Optional additional CSS classes
 * 
 * @example
 * ```jsx
 * <NavbarBanner />
 * ```
 * 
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