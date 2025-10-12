import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../../components/Footer/Footer';
 import { ToastContainer} from 'react-toastify';

const Root = () => {
    return (
        <div className=" bg-[#e5e7eb]">
              <div className="max-w-[1200px] mx-auto">
                   <Navbar></Navbar>
              
                    <Outlet></Outlet>
            
                    <Footer></Footer>
           
              </div>

              <ToastContainer></ToastContainer>
           
        </div>
    );
};

export default Root;