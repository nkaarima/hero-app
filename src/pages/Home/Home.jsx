import React from 'react';
import Banner from '../../components/Banner/Banner';
import StateSection from '../../components/StateSection/StateSection';
import { Link, NavLink, useLoaderData } from 'react-router-dom';
import '../../App.css'
import IndividualApp from '../IndividualApp/IndividualApp';


const Home = () => {
   
     const data =useLoaderData();

     const appsData=data.slice(0,8);
     //console.log(appsData);
   
    return (
        <div>
           <Banner></Banner>
           <StateSection></StateSection>

             <h1 className="text-[48px] font-bold text-center">Trending Apps</h1>
            <p className="text-[#627382] text-center">Explore All Trending Apps on the Market developed by us</p>
        
          
           <div className="grid grid-cols-1 gap-6 md:grid-cols-4 ">
             
            {
            
               appsData.map(appData=><IndividualApp appData={appData}></IndividualApp>)
              
            }

           </div>
            

           
           <div className="flex justify-center mt-5">
                    
                <button className="backgroundColor text-white"><NavLink to="applist">Show All</NavLink></button>

                       
           </div>
         
        </div>
    );
};

export default Home;