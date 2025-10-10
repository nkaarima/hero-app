import React from 'react';
import '../../App.css';
import googleImg from '../../assets/google play.png'
import appleImg from '../../assets/app store.png'
import AppButtons from '../AppButtons/AppButtons';
import bgImg from '../../assets/hero.png';

const imageInfo=[

    {   id:1,
        imageType:googleImg,
        imageName:"Google Play",
        link: 'https://play.google.com/store/games?hl=en&pli=1'
    },

    {   id:2,
        imageType:appleImg,
        imageName:"App Store",
        link: 'https://www.apple.com/app-store/'
    }
]

const Banner = () => {
    return (
        <div className="text-center">
            <h1 className="text-7xl mb-2.5 pt-[80px]">We Build <br />
                <span className="textColor">Productive </span>Apps</h1>
            <p>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.
                <br />
                Our goal is to turn your ideas into digital experiences that truly make an impact
            </p>

            <div className="font-semibold mt-3.5 flex justify-center">
             
               {
                imageInfo.map(image=><AppButtons key={image.id} image={image}></AppButtons>)
               }
                  


            </div>

             <div className="flex justify-center">

                 <img src={bgImg} className="mt-[40px]" alt="" />

             </div>
        </div>
    );
};

export default Banner;