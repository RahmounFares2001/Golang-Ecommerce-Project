'use client';

import React from 'react'
import MobileMenu from '../header/MobileMenu'
import Link from 'next/link'

// icons 
import { IoPersonOutline } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/globalRedux/store';
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';


export default function HeaderLayout() {

  // handle show login section
  const dispatch = useDispatch();
  const showLogin = useSelector((state: RootState)=> state.ui.showAuthSection);

  // handle show card section
  const showCardSection = useSelector((state: RootState)=> state.ui.showCardSection);

  return (
    <section className='flex items-center justify-between
            px-5 py-5 sm:px-14 sm:pt-7 xl:px-28 xl:py-10' >
        {/* large screen */}
        <ul className='hidden lg:flex gap-8 text-sm' >
          <Link href='/' className='text-gray-600' >Home</Link>
          <Link href='/'  >Shop</Link>
          <div className='cursor-pointer' >Producrs</div>
          <div className='cursor-pointer' >Contact</div>

        </ul>
        <Link href='/' className='text-2xl font-bold cursor-pointer tracking-widest' >VEPOT</Link>

        {/* mobile */}
        <MobileMenu />


        <ul className='hidden lg:flex gap-8 text-sm ' >
          <div className='flex justify-center items-center gap-2 cursor-pointer' 
               onClick={()=> {dispatch(setUi({key: 'showAuthSection', value: true}))}} >
           <IoPersonOutline className='text-lg'  />
            Login
          </div>
          <button 
              onClick={()=> {dispatch(setUi({key: 'showCardSection', value: true}))}} >Cart <span className='text-base' >($0)</span></button>

        </ul>
    </section>
  )
}