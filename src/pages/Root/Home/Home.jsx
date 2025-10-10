import React from 'react';
import Banner from '../../../components/Banner/Banner';
import StateSection from '../../../components/StateSection/StateSection';
import TrendingApps from '../../TrendingApps/TrendingApps';
import { Link, useLoaderData } from 'react-router-dom';
import '../../../App.css'
import IndividualApp from '../../IndividualApp/IndividualApp';

const Home = () => {
    const appsData= useLoaderData();
     const firstEightAppData= appsData.slice(0,8);
    //console.log(appsData);
    return (
        <div>
           <Banner></Banner>
           <StateSection></StateSection>
           <TrendingApps firstEightAppData={firstEightAppData}></TrendingApps>
           <div className="flex justify-center mt-5">
                    
                <button className="backgroundColor text-white">Show All</button>

                       
           </div>
         
        </div>
    );
};

export default Home;