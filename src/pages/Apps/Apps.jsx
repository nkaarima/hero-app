import React, { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import IndividualApp from '../IndividualApp/IndividualApp';
import { toast } from 'react-toastify';

const Apps = () => {

  const data= useLoaderData();       
   const [name,setName] =useState('');

    const handleSubmit= (e) =>{
        e.preventDefault();
    }
   
  
    const filteredApps= data.filter(appData => appData.title.toLowerCase().includes(name));

    if(filteredApps.length === 0){
       toast('No app has been found');
    }
   

   const handleNameChange = (e) => {
      setName(e.target.value.toLowerCase());
       
   }

   //console.log(name);



    return (
        <div className="p-[80px]">
             <div className="text-center">

                 <h1 className="font-bold text-[48px]">Our All Applications</h1>
                <p className="text-[#627382]">Explore All Apps on the Market developed by us. We code for Millions</p>

             </div>

             <div className="flex justify-between">
                 <h1 className="font-semibold">
                        <span>(</span>{filteredApps.length > 0 ? filteredApps.length : data.length} Apps Found
                        <span>)</span>
                  </h1>
                
                <form onSubmit={handleSubmit}>
                    <input type="text" name="search-app" id="" placeholder="search Apps" 
                     defaultValue={name}
                     onChange={handleNameChange}
                                   
                    className="border-2  
                           border-[#d2d2d2]" />

                </form>
                
             </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-4 mt-2.5">

                {    (filteredApps.length > 0 ? filteredApps :data).
                     map(appData=> <IndividualApp key={appData.id} appData={appData}></IndividualApp>)
                
                }


             </div>        
           
        </div>
    );
};

export default Apps;