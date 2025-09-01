import React from 'react';
import { NavLink } from 'react-router-dom';
import './navMenu.css';

export default function NavMenu() {
    return (
        <nav className="navbar">
            <ul className="menu">
                <li className="menu-item">
                    <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
                        Home
                    </NavLink>
                </li>

                <li className="menu-item">
                    <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : undefined)}>
                        About
                    </NavLink>
                </li>

                <li className="menu-item has-submenu">
                    <NavLink to="/products/1">
                        Products
                    </NavLink>
                    <ul className="submenu">
                        <li><NavLink to="/products/1" className={({ isActive }) => (isActive ? 'active' : undefined)}>Products One</NavLink></li>
                        <li><NavLink to="/products/2" className={({ isActive }) => (isActive ? 'active' : undefined)}>Products Two</NavLink></li>
                    </ul>
                </li>

                <li className="menu-item">
                    <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : undefined)}>
                        Contact
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}