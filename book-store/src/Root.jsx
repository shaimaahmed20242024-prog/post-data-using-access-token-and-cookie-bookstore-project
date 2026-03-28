import React from 'react'
import Navbar from '././components/Navbar/Navbar.jsx';
import Footer from '././components/Footer/Footer.jsx';
import { Outlet } from 'react-router';
 function Root() {
    return (
        <>
            <Navbar />          
            <Outlet/>
            <Footer />
        </>
    )
}
export default Root