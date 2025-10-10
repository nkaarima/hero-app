import React from 'react';
import '../../App.css';


const StateSection = () => {
    return (
        <div className="backgroundColor text-center text-white">
            <h1 className="text-[40px] pt-[80px]">Trusted By Millions, Built For You</h1>

            <div className="flex flex-col justify-between mt-[40px] px-20 pb-8 md:flex-row">
                  <div>
                <p>Total Downloads</p>
                <h1 className="text-[64px] font-bold">29.6M</h1>
                <p>21% more than last month</p>
            </div>

            <div>
                <p>Total Reviews</p>
                <h1 className="text-[64px] font-bold">906K</h1>
                <p>46% more than last month</p>
            </div>

            <div>
                <p>Active Apps</p>
                <h1 className="text-[64px] font-bold">132+</h1>
                <p>31 more will Launch</p>
            </div>


            </div>


          
        </div>
    );
};

export default StateSection;