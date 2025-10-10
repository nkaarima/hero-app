import React from 'react';
import  downloadImg from'../../assets/icon-downloads.png';
import ratingImg from '../../assets/icon-ratings.png';
import { NavLink } from 'react-router-dom';

const IndividualApp = ({appData}) => {
       const {image,title,downloads,ratingAvg} = appData;
       
    return (

         <NavLink to="/appDetails">
            
             <div className="max-w-[348px] border-2 border-red-300 p-2 space-y-2">

            <div>
                 <img src={image} className="w-[325px] h-[250px]" alt="" />
                      
            </div>  

            <h2 className="font-medium">{title}</h2>   

            <div className="flex justify-between ">
                <button className="bg-[#f1f5e8] text-[#00d390] flex gap-2.5 items-center px-2">
                    
                    <img src={downloadImg} className="w-[16px] h-[16px]" alt="" />
                    
                    {downloads}</button>

                <button className="bg-[#fff0e1] text-[#ff8811] flex gap-2.5 items-center">
                    
                    <img src={ratingImg} className="w-[16px] h-[16px]" alt="" />
                    
                    {ratingAvg}</button>
            </div> 
       


        </div>


         </NavLink>
        
    );
};

export default IndividualApp;