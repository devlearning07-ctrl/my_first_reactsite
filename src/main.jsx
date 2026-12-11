import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact.jsx'
import Passgen from './components/Passgen.jsx'
import Bgchange from './components/Bgchange.jsx'
import ProfileInfo from './components/ProfileInfo.jsx'
import ThemeSwitcher from './components/ThemeSwitcher.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {
        path:"",
        element: <Home/>
      },
      {
        path:"about",
        element: <About/>
      },
      {
        path:"password",
        element: <Passgen/>
      },
      {
        path:"contact",
        element: <Contact/>
      },
      {
        path:"bgchange",
        element: <Bgchange/>
      },
      {
        path:"themeswitch",
        element: <ThemeSwitcher/>
      },      
      {
        path:"profileinfo",
        element: <ProfileInfo/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
