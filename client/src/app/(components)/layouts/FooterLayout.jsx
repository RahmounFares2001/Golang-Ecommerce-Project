import React from 'react'


// icons 
import { RiTwitterXFill } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";


export default function FooterLayout() {
  const footerLinks = [
    {
      id: 1,
      title: "Customer Service",
      p1: "Help & Contact Us",
      p2: "Returns & Refunds",
      p3: "Online Stores",
      p4: "Terms & Conditions"
    },
    {
      id: 2,
      title: "Company",
      p1: "What We Do",
      p2: "Available Services",
      p3: "Latest Posts",
      p4: "FAQs"
    },
    {
      id: 3,
      title: "Social Media",
      p1: "Twitter",
      p2: "Instagram",
      p3: "Tumblr",
      p4: "Pinterest"
    },
    {
      id: 4,
      title: "Profile",
      p1: "My Account",
      p2: "Checkout",
      p3: "Order Tracking",
      p4: "Help & Support"
    }
  ];
  
  return (
    <>
    <div className='w-full py-10 sm:py-0 h-max sm:h-96 border-t border-b border-gray-700 grid items-center
        grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-black text-white'>
      {footerLinks.map((text, index) => (
        <div className='flex flex-col gap-3 sm:gap-5 pl-24 sm:pl-20'
              key={index} >
          <h1 className='font-bold pt-3 sm:pt-0' >{text.title}</h1>
          <ul className='flex flex-col gap-1 text-gray-200 text-xs' >
            <li className='cursor-pointer' >{text.p1}</li>
            <li className='cursor-pointer' >{text.p2}</li>
            <li className='cursor-pointer' >{text.p3}</li>
            <li className='cursor-pointer' >{text.p4}</li>
          </ul>
        </div>
      ))} 
    </div>

    <div className='py-5 px-20 flex flex-col sm:flex-row gap-5 sm:gap-0 justify-between
        bg-black' >
      <button className='text-gray-500 text-xs' >© 2024 Qode Interactive, All Rights Reserved</button>

      <div className='flex gap-2 text-gray-500' >
        <p className='text-xs' >Follow Us</p>
        <RiTwitterXFill className='cursor-pointer'  />
        <FaInstagram className='cursor-pointer' />
        <CiFacebook className='cursor-pointer' />
      </div>

    </div>
    </>
  )
}