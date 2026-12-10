"use client";


import Link from 'next/link'
import React, { useEffect, useState } from 'react'


// icons
import { LuLayoutDashboard } from "react-icons/lu";
import { MdLeaderboard } from "react-icons/md";
import { AiOutlineStock } from "react-icons/ai";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { RiCoupon3Line } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";
import { MdLogout } from "react-icons/md";


import { usePathname } from 'next/navigation';

// redux
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/globalRedux/store';
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';


export default function SideBar() {

    // show side bar
    const showSideBar = useSelector((state: RootState)=> state.ui.showAdminSideBar);
    const dispatch = useDispatch();

    // pathname current page
    const pathname = usePathname();  // Get current pathname

    // Extract currentPage
    const pagePart = pathname.split("/").find((segment, index, array) => {
      const adminIndex = array.indexOf("adminDashboard");
      return index === adminIndex + 1;
    });
  
  // side Bar Data
  const sideBarData = [
    {
      id: 1,
      name: 'Dashboard',
      activeName: undefined,
      icon: <LuLayoutDashboard className='text-xl' />,
      href: '/adminDashboard'
    },
    {
      id: 2,
      name: 'Leads',
      activeName: 'leads',
      icon: <MdLeaderboard className='text-xl' />,
      href: '/adminDashboard/leads'
    },
    {
      id: 3,
      name: 'Stock',
      activeName: 'stock',
      icon: <AiOutlineStock className='text-xl' />,
      href: '/adminDashboard/stock'
    },
    {
      id: 4,
      name: 'Products',
      activeName: 'products',
      icon: <MdOutlineProductionQuantityLimits className='text-xl' />,
      href: '/adminDashboard/products'
    },
    {
      id: 5,
      name: 'Users',
      activeName: 'users',
      icon: <FaRegUser className='text-xl' />,
      href: '/adminDashboard/users'
    },
    {
      id: 6,
      name: 'Coupons',
      activeName: 'coupons',
      icon: <RiCoupon3Line className='text-xl' />,
      href: '/adminDashboard/coupons'
    },
    {
      id: 7,
      name: 'Settings',
      activeName: 'settings',
      icon: <IoSettingsOutline className='text-xl' />,
      href: '/adminDashboard/settings'
    },
  ];
  return (
    <>
    <div className='w-3/12 h-[100] relative' >
        <div className='fixed top-0 left-0 bg-gray-100 w-3/12 lg:flex flex-col h-full
          pt-10 shadow-xl shadow-gray-500 gap-2' >
          <h1 className='text-2xl font-bold pb-5 pl-5' >VAPOT</h1>
          {sideBarData.map((item) => (
              <Link key={item.id} href={item.href}
                  className={`flex gap-2 items-center w-full hover:bg-black hover:text-white
                  pl-7 py-2
                  ${item.activeName === pagePart?.toLowerCase() ? 'bg-black text-white' : ''}`}>
                  {item.icon}
                  {item.name}
              </Link>
          ))}
          
          {/* Logout */}
          <button className='text-start flex gap-2 items-center w-full hover:bg-black hover:text-white
              pl-7 py-2'>
              <MdLogout className='text-xl'/>
              Logout
          </button>
        </div>
    </div>

    {/* mobile side bar */}
    <div className='bg-gray-100 w-4/5 sm:w-3/5 md:w-2/5 flex flex-col h-[100vh]
         pt-10 shadow-md shadow-gray-500 gap-2 lg:hidden
        fixed top-0 left-0 z-50' >
        <h1 className='text-2xl font-bold pb-5 pl-5' >VAPOT</h1>
        {sideBarData.map((item) => (
            <Link key={item.id} href={item.href}
                className={`flex gap-2 items-center w-full hover:bg-black hover:text-white
                pl-7 py-2
                ${item.activeName === pagePart?.toLowerCase() ? 'bg-black text-white' : ''}`}>
                {item.icon}
                {item.name}
            </Link>
        ))}
        
         {/* Logout */}
         <button className='text-start flex gap-2 items-center w-full hover:bg-black hover:text-white
            pl-7 py-2'>
            <MdLogout className='text-xl'/>
            Logout
        </button>
    </div>

    {/* overlay */}
    {showSideBar && 
    <div className='fixed w-full h-[100vh] bg-black/70 z-40 lg:hidden'
        onClick={()=> {dispatch(setUi({key: 'showAdminSideBar', value: false}))}} ></div> }
    </>
  )
}