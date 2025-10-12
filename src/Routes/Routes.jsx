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
         loader: async () => {
            const res= await fetch('/data.json');
            return res.json();
         },

         path:'/',
        element:<Home></Home>
       },

       {
        path:'/apps',
        loader: async () => {
            const res= await fetch('/data.json');
            return res.json();
         },
        element:<Apps></Apps>
       },
       
       {
         loader: async () => {
            const res= await fetch('/data.json');
            return res.json();
         },
         path:'/installation',
         element:<Installation></Installation>
       },

       {
        loader: async () => {
             const res= await fetch('/data.json');
             return res.json();
         },
         
        path:'/appDetails/:id',
        element:<AppDetails></AppDetails>
        
       },
       {
        
        path:'/applist',
         loader: async () => {
            const res= await fetch('/data.json');
            return res.json();
         },
        element:<AppList></AppList>
       }


        ]
     },



])