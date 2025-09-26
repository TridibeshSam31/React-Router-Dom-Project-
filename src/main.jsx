import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route ,  RouterProvider } from 'react-router-dom'  
import Layout from './Layout.jsx'
import Home from './Components/Header/Home/Home.jsx'
import About from './Components/Header/About/About';


//now there would be no effect on the web page because in order to render the page we need a router so we will use createBrowserRouter from react-router-dom

const router = createBrowserRouter(
  createRoutesFromElements(
    //createRoutesFromElements is used to create routes from elements
    <Route path="/" element={<Layout />} > //isse mtlb ki hum iss / wale page mai hi home about wagera load krwa rhe hai
      <Route path="" element={<Home />} />
      <Route path="About/" element={<About />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} /> 
  </StrictMode>,
)



