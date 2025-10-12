import React from 'react';


const Installation = () => {
    
    return (
        <div>
             <div className="text-center mt-3">
                <h1 className="text-[40px] font-bold">Your Installed Apps</h1>
                 <p className="text-[#627382]">Explore All Trending Apps on the Market developed by us</p>

             </div>

             
                 <div className="flex justify-between">
                     <h3 className="font-bold">Apps found</h3>
                     <details className="dropdown">
                           <summary className="border-1 border-[#627382]">Sort By Size</summary>
                            <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                <li><a>High-Low</a></li>
                                <li><a>Low-High</a></li>
                            </ul>
                    </details>
                 </div>

               

               
        </div>
    );
};

export default Installation;