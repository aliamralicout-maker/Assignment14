import React from "react";
import "./Navbar.css";
import { useState } from 'react'
import { useEffect } from 'react';

import imgLogo from "../../assets/Images/logo-GdqARQRt.png";

import { Link, NavLink } from "react-router";


export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);
  const [liColor, setLiColor] = useState();
  
  const toggleMenu = ()=>{
    setIsOpen(!isOpen);
  }




useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth >= 768) { 
      setIsOpen(false); 
    }
  };

  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);



  return (
    <>

{/* sidbar */}
<section id="hiddenSidbar" className="d-flex justify-content-between">
  <div id="z" className="d-flex align-items-center pe-3">
    <div className="w-1"><img src={imgLogo} className="w-75" alt="" /></div>
    <div>
      <div className="text-light"><span>عدسة</span></div>
      <div className="gold-color"><span className="w-s">عالم التصوير الفوتوغرافي</span></div>
    </div>
  </div>

  <div className="p-3">
    <button onClick={toggleMenu} className="btn">
      <i className={`${isOpen ? 'fs-3 fas fa-x gray-color fs-5' : 'fs-3 fas fa-bars gray-color fs-5'}`}></i>
    </button>
  </div>
</section>

<div className={`${isOpen ? 'd-block active' : 'dNone'} text-white bg-nave position-fixed z200 start-0 end-0 p-5`}>
  <div className="bg-side p-3 rounded-4 w-100">
    <ul>
      <li  className={`p-2 rounded-3 ${liColor === 1 ? 'activeLi' : ''}`} onClick={()=> {setLiColor(1) , setIsOpen(false)}}>
        <Link to="/" className="text-decoration-none text-white">الرئيسية</Link>
      </li>

      <li className={`p-2 rounded-3 ${liColor === 2 ? 'activeLi' : ''}`} onClick={()=> {setLiColor(2),setIsOpen(false)}}>
        <Link to="/blog" className="text-decoration-none text-white">المدونة</Link>
      </li>

      <li className={`p-2 rounded-3 ${liColor === 3 ? 'activeLi' : ''}`} onClick={()=> {setLiColor(3),setIsOpen(false)}}>
        <Link to="/about" className="text-decoration-none text-white">من نحن</Link>
      </li>
    </ul>



            <button className="py-2 w-100 rounded-5 shadow text-white bgOrange">ابدأ القراءة</button>
        </div>
      </div>


{/* navbar */}
        <section id="hiddennavbar" className="bg-nave border-gray-bottom position-fixed top-0 start-0 end-0 z100">
      <div className="container">
          <div id="navDisplay" className="x p-2 d-flex justify-content-between ">
          {/* 1 */}
        <div id="z"  className="d-flex align-items-center pe-3">
          <div className="w-1"><img src={imgLogo} className="w-75" alt="" /></div>
          <div>
            <div className="text-light"><span>عدسة</span></div>
            <div className="gold-color"><span className="w-s">عالم التصوير الفوتوغرافي</span></div>
          </div>
        </div>

        {/* 2 */}
        <div className="boreder-gray d-flex justify-content-around py-1 rounded-5 w-18">
          <NavLink to="/"  className={(x)=>x.isActive ? `bg-orang-color rounded-5 px-3 py-1 text-white text-decoration-none` : ` rounded-5 px-3 py-1 text-white text-decoration-none`}>الرئيسية</NavLink>
          <NavLink to="/blog" className={(x)=>x.isActive ? `bg-orang-color rounded-5 px-3 py-1 text-decoration-none`:` rounded-5 px-3 py-1 text-decoration-none`}>المدونة</NavLink>
          <NavLink to="/about" className={(x)=>x.isActive ? `bg-orang-color rounded-5 px-3 py-1 text-decoration-none`:` rounded-5 px-3 py-1 text-decoration-none`}>من نحن</NavLink>
        </div>

        {/* 3 */}
        <div className="d-flex align-items-center ">
          <div className="ms-2"><button className="btn btn-none text-secondary"><i className="fa-solid fa-search"></i></button></div>
          <div className="bg-orang-color rounded-5 px-3 py-2 "><a href="/blog">ابدأ القراءة</a></div>
        </div>
          </div>
      </div>
      </section>
    </>
  );
}


