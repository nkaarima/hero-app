import React from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import '../../App.css';
import  donwloadImg from '../../assets/icon-downloads.png';
import ratingImg from '../../assets/icon-ratings.png';
import reviewImg from '../../assets/icon-review.png';


const AppDetails = () => {
     const {id}=  useParams();
    
      const appId= parseInt(id);

      const apps= useLoaderData();
      //console.log(typeof appId);
   
      const data = apps.find(app => app.id === appId);
      console.log(data);

      const {companyName,description,downloads,image,ratingAvg,reviews,title,size}= data;

      
    return (
        <div>
             <div className="flex flex-col gap-8 p-5.5 border-b border-[#001931] md:flex-row">
                  <img src={image} className="w-[180px] h-[150px]" alt="" />

                   <div>
                        <h1 className="font-bold text-[32px]">{title}</h1>
                        <p className="text-[#627382]">Developed by 
                       <span className="textColor"> {companyName}</span></p>
                        
                        <div className="border-t border-[#001931]">

                           <div className="mt-3.5 flex flex-col justify-between items-center space-y-3.5 space-x-3 md:flex-row">
                             
                                <div>
                       
                                    <img src={donwloadImg} className="w-[40px] h-[40px]" alt="" />
                                    <p>Downloads</p>
                                    <h1 className="font-extrabold text-[40px]">{downloads}K</h1>
                                
                                </div>

                                <div>
                                   <img src={ratingImg} className="w-[40px] h-[40px]" alt="" />
                                    <p>Average Rating</p>
                                    <h1 className="font-extrabold text-[40px]">{ratingAvg}</h1>
                                </div>

                                <div>        
                                    <img src={reviewImg} className="w-[40px] h-[50px]" alt="" />
                                    <p>Total Reviews</p>
                                     <h1 className="font-extrabold text-[40px]">{reviews}</h1>
                                </div>
                            
                            
                            </div>

                           <button className="bg-[#00d390] text-white w-[239px] px-[20px]">Install Now <span>({size})</span> MB</button>

                        </div>

                  </div>

             </div>

               

            
        </div>         
        
    );
};

export default AppDetails;