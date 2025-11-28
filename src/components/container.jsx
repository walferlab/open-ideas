import React from "react";

import { NavLink } from "react-router-dom";

import '../components/container.css'


/*------setTitle----------------------------*/
export function SetTitle({heading, subheading=null}) {
    return (
        <>
            <div className="title-heading">{heading}</div>
            <div className="title-subheading">{subheading}</div>
        </>
    );
}


/*---------makeContainer---------------------*/
export function Container({width, height, imgSrc, title=null, redirect=null}) {

    return (
        <>
        <NavLink to={redirect}>
        <div className="ContainerSpike" style={{width:width, height:height}}>
            <img src={imgSrc} alt={title} loading="lazy"/>
            <p>{title}</p>
        </div>
        </NavLink>
        </>
    );
}

/*----------error, success and info types ----------------------*/
export function Popup({type, text}) {
    if (type=='success') return(
        <>
        <div className="popup" style={{background:'#406d29ff'}}>
            <p>{text}</p>
            <button><span className="material-symbols-outlined">close</span></button>
        </div>
        </>
    );
    if (type=='error') return(
        <>
        <div className="popup" style={{background:'#a94329ff'}}>
            <p>{text}</p>
            <button><span className="material-symbols-outlined">close</span></button>
        </div>
        </>
    );
    if (type=='info') return(
        <>
        <div className="popup" style={{background:'#5a5988ff'}}>
            <p>{text}</p>
            <button><span className="material-symbols-outlined">close</span></button>
        </div>
        </>
    );
}