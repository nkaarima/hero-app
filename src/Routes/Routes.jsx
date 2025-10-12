import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root/Root";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installation from "../pages/Installation/Installation";
import AppDetails from "../pages/AppDetails/AppDetails";
import AppList from "../pages/AppList/AppList";
import ErrorPage from "../pages/ErrorPage/ErrorPage";


export const router= createBrowserRouter([

     {
        path:'/',
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children:[
   
       {
         index:true,
         loader: () => fetch('/data.json'),

         path:'/',
        Component:Home
       },

       {
        path:'/apps',
        loader: () => fetch('/data.json'),
        Component:Apps
       },
       
       {
         loader:  () =>  fetch('/data.json'),
         path:'/installation',
        Component:Installation
       },

       {
        loader: () => fetch('/data.json'),  
        path:'/appDetails/:id',
       Component:AppDetails
        
       },
       {
        
        path:'/applist',
         loader: () =>  fetch('/data.json'),
        Component:AppList
       }


        ]
     },



])