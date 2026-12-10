"use client"

import Link from 'next/link';
import React, { useState } from 'react'

// icons
import { MdMenu } from "react-icons/md";
import { IoClose } from "react-icons/io5";

// redux
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/globalRedux/store';
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';


export default function MobileMenu() {

  // handle menu
  const [openMenu, setOpenMenu] = useState(false);

  // handle show login section
  const dispatch = useDispatch();
  const showLogin = useSelector((state: RootState)=> state.ui.showAuthSection);

  // handle show card
  const showCardSection = useSelector((state: RootState)=> state.ui.showCardSection);

  return (
    <div className='lg:hidden z-40' >
        <MdMenu className='text-3xl cursor-pointer'
                onClick={()=> {setOpenMenu(true)}} />

        {/* menu */}
        {openMenu && 
        <div className='absolute top-0 right-0 w-4/5 sm:w-3/5 md:w-2/5 h-screen bg-customBlack text-gray-200  
              sm:text-xl flex flex-col gap-10 justify-start pt-20  items-start pl-24 bg-black' >
          {/* close */}
          <IoClose className='text-3xl absolute top-5 right-5 cursor-pointer'
                  onClick={()=> {setOpenMenu(false)}} />

          {/* links */}
          <Link href='/'  >Home</Link>
          <Link href='/'  >Shop</Link>
          <div className='cursor-pointer' >Producrs</div>
          <div className='cursor-pointer' >Contact</div>
          <button 
              onClick={()=> {dispatch(setUi({key:'showCardSection', value: true}))
                    setOpenMenu(false)}} >Cart <span className='text-base' >($0)</span> </button>
          {/* <Link href='/'  >Profile</Link> */}
          <button 
              onClick={()=> {dispatch(setUi({key: 'showAuthSection', value: true}))
                            setOpenMenu(false)}} >
              Login</button>
        </div> }
        
    </div>
  )
}
