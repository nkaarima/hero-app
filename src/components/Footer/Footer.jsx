import React from 'react';
import logoImg from '../../assets/logo.png';
import twitterImg from '../../assets/twitter.png';
import { Linkedin, Facebook  } from 'lucide-react';


const Footer = () => {
    return (
        <div className="mt-7 max-w-[1200px]  mx-auto bg-[#001931]">
             <div className="px-[80px] pt-[35px] flex flex-col justify-between items-center md:flex-row">
                 <div className="flex gap-2 items-center">
                        <img src={logoImg} className="w-[40px] h-[40px]" alt="" />
                       <h2 className="text-[16px] text-white">Hero IO</h2>
                </div>

                <div className="mt-8 md:">
                    <h1 className="text-2xl text-white">Social Links</h1>
                      <div className="flex gap-2 mt-4">
                            <img src={twitterImg} alt="" />
                            <Linkedin className="bg-white rouunded-lg"></Linkedin>
                            <Facebook className="bg-white rounded-lg"></Facebook>
                      </div>
                    
                     
                </div>

             </div>
                <h3 className="text-white text-center mt-3.5">Copyright © 2025 - All right reserved</h3>
                
               
            
        </div>
    );
};

export default Footer;