// Create a Router

import { Children } from "react";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
const router = createBrowserRouter([
  {
    path : '/',
    element : <MainLayout/>,
    Children : [
      {
        path : 'home',
        element : <Home/>
      }, 
      {
        path : 'about',
        element : <About/>
      }, 
      {
        path : 'contact',
        element : <Contact/>
      }
    ]
  }
])


const App = ()=>{
  return <h1>TanStack Query</h1>
}

export default App;