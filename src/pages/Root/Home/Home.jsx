import React from 'react';
import Banner from '../../../components/Banner/Banner';
import StateSection from '../../../components/StateSection/StateSection';
import TrendingApps from '../../TrendingApps/TrendingApps';
import { Link, NavLink, useLoaderData } from 'react-router-dom';
import '../../../App.css'
import IndividualApp from '../../IndividualApp/IndividualApp';

const Home = () => {
    const data= useLoaderData();
     const appsData= data.slice(0,8);
    //console.log(appsData);
    return (
        <div className="">
           <Banner></Banner>
           <StateSection></StateSection>
           <TrendingApps appsData={appsData}></TrendingApps>
           <div className="flex justify-center mt-5">
                    
                <button className="backgroundColor text-white"><NavLink to="applist">Show All</NavLink></button>

                       
           </div>
         
        </div>
    );
};

export default Home;