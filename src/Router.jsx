import React from 'react'
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import MainOutlet from './MainOutlet';
import HomePage from './Pages/HomePage';
import About from './Pages/About';
import Pricing from './Pages/Pricing';
import Blog from './Pages/Blog';
import Servics from './Pages/Servics';

const route = createBrowserRouter([
    {
        path: "/",
        element: <MainOutlet />,
        children: [
            { index: true, element: <HomePage /> },
            {path:"/HomePage", element:<HomePage/>},
            {path:"/about", element:<About/>},
            {path:"/pricing", element:<Pricing/>},
            {path:"/blog", element:<Blog/>},
            {path:"/servics", element:<Servics/>}
        ]
    },
    
])

export default route