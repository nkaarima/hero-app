import { createBrowserRouter } from "react-router-dom";
import Root from "../../pages/Root/Root";
import Home from "../../pages/Root/Home/Home";
import Apps from "../../pages/Apps/Apps";
import Installation from "../../pages/Installation/Installation";
import AppDetails from "../../pages/AppDetails/AppDetails";
import AppList from "../../pages/AppList/AppList";




export const router= createBrowserRouter([

     {
        path:'/',
        Component: Root,
        children:[
   
       {
         index:true,
         loader: () => fetch('data.json'),
         path:'/',
         Component:Home
       },

       {
        loader: () => fetch('data.json'),
        path:'/apps',
        Component:Apps
       },
       
       {
         path:'/installation',
         Component:Installation
       },

       {
        path:'/appDetails',
        Component:AppDetails
       },
       {
        loader: () => fetch('data.json'),
        path:'/applist',
        Component:AppList
       }


        ]
     },



])