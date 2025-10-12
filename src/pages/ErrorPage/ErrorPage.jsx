import React from 'react';
import  errorImg from '../../assets/App-Error.png';
import Root from '../Root/Root';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const ErrorPage = () => {
    return (
        
        <div>
            <Navbar></Navbar>
             <div className="flex justify-center mt-10">
                 <img src={errorImg} alt="" />
             </div>
             <Footer></Footer>
        </div>
    );
};

export default ErrorPage;