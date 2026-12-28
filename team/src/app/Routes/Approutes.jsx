import React from 'react'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Authlayout from '../layout/Authlayout'
import Loginpages from '../../feacture/Auth/UI/Pages/Loginpages'
import Registerpage from '../../feacture/Auth/UI/Pages/Registerpage'
import Dashboardlayout from '../layout/Dashboardlayout'
import Homepages from '../../feacture/Dashboard/UI/Pages/Homepages'


 let router = createBrowserRouter([
  {
    path:"/",
    element:<Authlayout></Authlayout>,
    children:[
      {
        path:"",
        element:<Loginpages></Loginpages>
      }
      ,{
        path:"/register",
        element:<Registerpage></Registerpage>
      }
    ]
  },

  {
    path:"/home",
    element:<Dashboardlayout></Dashboardlayout>,
    children:[
      {
        path:"",
        element:<Homepages></Homepages>
       
      }
    ]
  }
 ])

const Approutes = () => {
  return <RouterProvider router={router}></RouterProvider>
}

export default Approutes