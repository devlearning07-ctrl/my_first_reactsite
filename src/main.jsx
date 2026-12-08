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
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
