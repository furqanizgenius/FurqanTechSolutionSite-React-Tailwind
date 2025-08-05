import { useState } from 'react'
// import './App.css'
import Main from './assets/components/Main'
import Home from './assets/components/Home'
import Marketplace from './assets/components/Marketplace'
import Consultancy from './assets/components/Consultancy'
import OurTeam from './assets/components/OurTeam'
import Login from './assets/components/Login'
import About from './assets/components/About'
import Contact from './assets/components/Contact'
import Footer from './assets/components/Footer'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <> <Main /> <Home /> </>
    },
    {
      path: "/marketplace",
      element: <> <Main /> <Marketplace /> </>
    },
    {
      path: "/consultancy",
      element: <> <Main /> <Consultancy /> </>
    },
    {
      path: "/ourTeam",
      element: <> <Main /> <OurTeam /> </>
    },
    {
      path: "/login",
      element: <> <Main /> <Login /> </>
    },
    {
      path: "/about",
      element: <> <Main /> <About /> </>
    },
    {
      path: "/contact",
      element: <> <Main /> <Contact /> </>
    }
  ])
  return (
    <>
      <RouterProvider router={router} />

      <Footer />
    </>
  )
}

export default App
