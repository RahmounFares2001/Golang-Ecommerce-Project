'use client';

import MobileSideBar from '@/app/(components)/profile/MobileSideBar';
import ProfileSideBar from '@/app/(components)/profile/ProfileSideBar';
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';
import { RootState } from '@/app/globalRedux/store';
import { useFormik } from 'formik';
import React, { useState } from 'react'


// icons
import { BiShow } from "react-icons/bi";
import { BiHide } from "react-icons/bi";
import { IoMenu } from 'react-icons/io5';
import { useDispatch, useSelector } from 'react-redux';



export default function Page() {
  // show/hide password
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

   // formik
   const handleSubmit = (values: any, actions: any) => {
    console.log('form');
    }
  const formik = useFormik({
    initialValues: {
      oldPassword: '',
      newPassword: '',
      repeatPassword: '', 
    },
    onSubmit: handleSubmit,
  });

  //
  const dispatch = useDispatch();
  const showProfileSideBar = useSelector((state: RootState) => state.ui.showProfileSideBar);

  return (
    <>
      {/* sideBar */}
      <ProfileSideBar />
      <MobileSideBar /> 

       {/* overlay */}
       {showProfileSideBar && 
        <div className='fixed bg-black/70 top-0 left-0 w-screen h-screen z-10'
          onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: false}))}} >
        </div>
      }
      
      <main className='w-full h-screen flex flex-col gap-10 items-center pt-10 lg:pt-14 bg-gray-100'>
        <form
          autoComplete='off'
          onSubmit={formik.handleSubmit}
          className='w-11/12 sm:w-3/5 flex flex-col gap-5'
        >
          <div className='flex justify-between items-center w-full pb-10 sm:pb-0' >
            <h1 className='text-2xl sm:text-3xl font-bold' >Security</h1>

              <IoMenu className={`text-black text-4xl cursor-pointer
                lg:hidden`}
                onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: true}))}} />
          </div>


          {/* Old Password */}
          <div className='w-full flex flex-col gap-2 relative'>
            <label htmlFor='oldPassword'>Old Password</label>
            <input
              type={`${showOldPassword ? 'text' : 'password'}`}
              name='oldPassword'
              value={formik.values.oldPassword}
              onChange={formik.handleChange}
              className={`px-3 sm:px-5 py-2 sm:py-3 text-gray-400 rounded-md bg-gray-50 border border-gray-300`}
            />
            <div className="absolute top-11 right-3 flex items-center text-xl">
            {!showOldPassword ? 
              <BiHide className="text-gray-500 cursor-pointer"
                      onClick={()=> {setShowOldPassword(true)}} /> :
              <BiShow className="text-gray-500 cursor-pointer"
                      onClick={()=> {setShowOldPassword(false)}} /> }
            </div>
          </div>

          {/* New Password */}
          <div className='w-full flex flex-col gap-2 relative'>
            <label htmlFor='newPassword'>New Password</label>
            <input
              type={`${showNewPassword ? 'text' : 'password'}`}
              name='newPassword'
              value={formik.values.newPassword}
              onChange={formik.handleChange}
              className={`px-3 sm:px-5 py-2 sm:py-3 text-gray-400 rounded-md bg-gray-50 border border-gray-300`}
            />
            <div className="absolute top-11 right-3 flex items-center text-xl">
            {!showNewPassword ? 
              <BiHide className="text-gray-500 cursor-pointer"
                      onClick={()=> {setShowNewPassword(true)}} /> :
              <BiShow className="text-gray-500 cursor-pointer"
                      onClick={()=> {setShowNewPassword(false)}} /> }
            </div>
          </div>

          {/* Repeat Password */}
          <div className='w-full flex flex-col gap-2 relative'>
            <label htmlFor='repeatPassword'>Repeat Password</label>
            <input
              type={`${showRepeatPassword ? 'text' : 'password'}`}
              name='repeatPassword'
              value={formik.values.repeatPassword}
              onChange={formik.handleChange}
              className={`px-3 sm:px-5 py-2 sm:py-3 text-gray-400 rounded-md bg-gray-50 border border-gray-300`}
            />
            <div className="absolute top-11 right-3 flex items-center text-xl">
            {!showRepeatPassword ? 
              <BiHide className="text-gray-500 cursor-pointer"
                      onClick={()=> {setShowRepeatPassword(true)}} /> :
              <BiShow className="text-gray-500 cursor-pointer"
                      onClick={()=> {setShowRepeatPassword(false)}} /> }
            </div>
          </div>

          <button className='w-full py-3 text-white bg-black rounded-md mt-5'
                  type='submit' >Submit</button>

          <button className='text-sm text-start hover:text-black text-gray-400 font-bold' >Forget Password ?</button>
        </form>
      </main>

    </>
  )
}
