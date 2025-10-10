import React from 'react';
import IndividualApp from '../IndividualApp/IndividualApp';

const TrendingApps = ({firstEightAppData}) => {
     //console.log(appsData);

    

    return (
        <div>
            <h1 className="text-[48px] font-bold text-center">Trending Apps</h1>
            <p className="text-[#627382] text-center">Explore All Trending Apps on the Market developed by us</p>
        
          
           <div className="grid grid-cols-1 gap-6 md:grid-cols-4 ">

              {
                firstEightAppData.map(appData=> <IndividualApp key={appData.id} appData={appData}></IndividualApp>)
              } 
  

           </div>
        
        
        
        
        </div>

    );
};

export default TrendingApps;