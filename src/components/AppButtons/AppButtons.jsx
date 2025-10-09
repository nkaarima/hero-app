import React from 'react';
import { NavLink } from 'react-router-dom';

const AppButtons = ({image}) => {
     //console.log(image);

     const {imageType, imageName, link} = image;
    return (
        <div>

            <NavLink to={link}>
               <button className="border-1 border-[#d2d2d2] mr-3 flex">
                     <img src={imageType} className="w-[26px] h-[26px] px-1" alt="" />
                        <p>{imageName}</p>

                    </button>

            </NavLink>
            
        </div>
    );
};

export default AppButtons;