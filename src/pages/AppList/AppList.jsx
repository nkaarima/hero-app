import React from 'react';
import { useLoaderData } from 'react-router-dom';
import IndividualApp from '../IndividualApp/IndividualApp';
import Banner from '../../components/Banner/Banner';
import StateSection from '../../components/StateSection/StateSection';


const AppList = () => {
     const data= useLoaderData();
    return (
        <div>

             <Banner></Banner>
             <StateSection></StateSection>

             <h1 className="text-[48px] font-bold text-center">Trending Apps</h1>
            <p className="text-[#627382] text-center">Explore All Trending Apps on the Market developed by us</p>
       
            <div className="grid grid-cols-1 gap-6 mt-4.5 md:grid-cols-4 ">

            {
                data.map(appData=> <IndividualApp key={appData.id} appData={appData}></IndividualApp>)
              } 
  

           </div>
         


        </div>
      
    );
};

export default AppList;