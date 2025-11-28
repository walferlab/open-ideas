import React  from "react";

import { useState, useEffect } from "react";

import { NavLink } from 'react-router-dom';

import { useWinHeight, useWinWidth } from "../assets/elements/spike";

import './Navbar.css';

export default function Navbar() {

    //window resize
    let width = useWinWidth();

    const [ menuOpen, setMenuOpen] = useState(false);

    const menuToggle = ()=> setMenuOpen(!menuOpen);


    if (width <= 750) return (
         <nav>
            <div className="menubar">

                <div className="start">Open Ideas</div>
                <div className="menu-action" onClick={menuToggle}><span className="material-symbols-outlined">
{menuOpen ? 'close' : 'menu'}</span></div>

            </div>

            <div className="menu-links" style={{display:(menuOpen ? 'flex' : 'none')}}>

                <NavLink to={'/'}> 

                    <button className="nav-btn">Discover</button>

                </NavLink>

                <NavLink to={'/'}> 

                    <button className="nav-btn">Browse Ideas</button>

                </NavLink>

                <NavLink to={'/'}> 

                    <button className="nav-btn">Resources</button>

                </NavLink>

                <NavLink to={'/'}> 

                    <button className="nav-btn">Support</button>

                </NavLink>

                <NavLink to={'/upload-idea'}>

                    <button className="nav-btn-submit">Submit Your Idea</button>

                </NavLink>

            </div>
        </nav>
    );

    return (
        <nav>
            <div className="navbar">

                    <div className="start">Open Ideas</div>

                <div className="nav-links">

                    <NavLink to={'/'}> 

                        <button className="nav-btn">Discover</button>

                    </NavLink>

                    <NavLink to={'/'}> 

                        <button className="nav-btn">Browse Ideas</button>

                    </NavLink>

                    <NavLink to={'/'}> 

                        <button className="nav-btn">Resources</button>

                    </NavLink>

                    <NavLink to={'/'}> 

                        <button className="nav-btn">Support</button>

                    </NavLink>

                </div>

                <div className="user-actions">

                    <NavLink to={'/upload-idea'}>

                        <button className="nav-btn-submit">Submit Your Idea</button>

                    </NavLink>

                </div>
            </div>
        </nav>
    );
}