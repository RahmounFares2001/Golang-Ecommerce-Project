'use client';

import Image from 'next/image'
import React, { useState } from 'react'

// icons
import { IoMenu } from "react-icons/io5";


// components
import EditImage from '../(components)/profile/EditImage';
import EditPersonalInformations from '../(components)/profile/EditPersonalInformations';
import EditProfileAddress from '../(components)/profile/EditProfileAddress';

// redux
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../globalRedux/store';
import { setUi } from '../globalRedux/features/ui/uiSlice';
import ProfileSideBar from '../(components)/profile/ProfileSideBar';
import MobileSideBar from '../(components)/profile/MobileSideBar';


export default function Page() {

  // handle show side bar
  const dispatch = useDispatch();
  
  const showProfileSideBar = useSelector((state: RootState) => state.ui.showProfileSideBar);
    
  return (
    <>
      {/* side bar */}
      <ProfileSideBar />
      <MobileSideBar /> 
      
      {/* overlay */}
      {showProfileSideBar && 
        <div className='fixed bg-black/70 top-0 left-0 w-screen h-screen z-10'
          onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: false}))}} >
        </div>
      }

    
    <section className={`w-full bg-gray-100 flex flex-col gap-10 justify-start items-start  
            px-2 sm:px-4 md:px-10 py-10`} >

        <div className='flex justify-between items-center w-full px-3 lg:px-0' >
          <h1 className='text-2xl sm:text-3xl font-bold' >My Profile</h1>

          <IoMenu className={`text-black text-4xl cursor-pointer
              lg:hidden`}
              onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: true}))}} />
        </div>

        <div className='w-full flex flex-col gap-10' >

            {/* profile photo */}
            <EditImage />

            {/* personal informations */}
            <EditPersonalInformations />

            {/* adress */}
            <EditProfileAddress />
            
            
        </div>
        
    </section>
    </>
  )
}
