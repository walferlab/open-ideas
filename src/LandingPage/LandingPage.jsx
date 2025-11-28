import React from "react";

import { NavLink } from 'react-router-dom';

import { useState, useEffect } from "react";

import '../LandingPage/LandingPage.css';


/*####################user-defined imports###########################*/
import { useWinHeight, useWinWidth } from "../assets/elements/spike";

import Navbar from '../components/Navbar';

import { Container, SetTitle } from "../components/container";

import { SDGs } from '../assets/data/sdgs';



/*##############landing-page-function##################################*/
export default function LandingPage() {

    const sdg_width = '350px';
    const sdg_height = '230px';

    return (
        <><Navbar/>
        <main>

            <div className="banner" style={{height:(useWinHeight() - 60)}}>
                <p>Share Ideas That Shape a Sustainable <span>Future</span></p>

                <NavLink to={'/upload-idea'}>
                    <button>Share Your Ideas</button>
                </NavLink>
                <img src='/images/hot_ballon_in_sky.jpg' height={useWinHeight() - 60}/>
            </div>

            <SetTitle
            heading="Discover"
            subheading="Browse Varoius SDG category here"/>

            <div className="Container-Wrapper">
                {
                    SDGs.map((sdg)=>{
                        return (
                            <Container
                            key={sdg.id}
                            width={sdg_width}
                            height={sdg_height}
                            imgSrc={sdg.imageLink}
                            title={sdg.name}
                            />
                        );
                    })
                }
            </div>

        </main></>
    );
}