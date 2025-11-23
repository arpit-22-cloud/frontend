import Awards from "./Awards";
import Eduction from "./Education";
import Hero from "./Hero";
import Navbar from "../Navbar";
import Pricing from "./Pricing";
import Stats from "./Stats";
import OpenAccount from "../OpenAccount";
import Footer from "../Footer";
import React from 'react';

function Homepage() {
    return ( 
        <>
        <Navbar />
        <Hero />
        <Awards /> 
        <Stats />
         <Pricing />
        <Eduction />
       
       
        <OpenAccount />
        <Footer/>
        </>
     );
}

export default Homepage;