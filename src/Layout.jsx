import React from 'react'
import {Outlet} from 'react-router-dom'
import Header from './components/header/Header'
import Footer from './Components/Header/Footer/Footer.jsx'




function Layout() {
  return (
    <>
   <Header/>
   <Outlet/>
   <Footer/>
   </>
  )
}

export default Layout


//<Outlet /> is a placeholder for rendering nested routes in React Router (v6+).
/*Your Layout component acts as a shell or frame with:

A <Header /> always at the top

A <Footer /> always at the bottom

And in between them, <Outlet /> is where page-specific content (like /about, /home, etc.) will be displayed.
*/