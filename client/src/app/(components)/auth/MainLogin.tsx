"use client";

import React, { useState } from 'react'

// components
import SignIn from './SignIn'
import SignUp from './SignUp'

// redux

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/globalRedux/store';
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';



export default function MainLogin() {
  // handle showing login section
  const dispatch = useDispatch();
  const showLogin = useSelector((state: RootState) => state.ui.showAuthSection);

  // handle current situation : login or register
  const [currentSection, setCurrentSection] = useState('login')
  return (
    <>
    {showLogin &&
      <>
      <div className='fixed z-30 w-[100vw] h-[100vh] flex justify-center items-center ' >
        <div className="flex justify-center items-center" >   
          <div className='bg-white z-40 flex flex-col gap-7 w-80 h-[500px] relative' >
              <div className='flex h-10 w-full text-sm' >
                  <button className={`${currentSection == 'login' && 'bg-gray-100'} w-1/2 `} 
                        onClick={()=> {setCurrentSection('login')}}>LOGIN</button>
                  <button 
                        onClick={()=> {setCurrentSection('register')}} className={`${currentSection == 'register' && 'bg-gray-100'} w-1/2 `} >REGISTER</button>
              </div>
              {currentSection == 'register' ?
                  <SignUp /> :
                  <SignIn /> }
          </div>  
        </div>
        {/* overlay   */}
        <div className='fixed top-0 right-0 z-20 w-[100vw] h-[100vh] flex justify-center items-center
          bg-black/70'
          onClick={()=> dispatch(setUi({key: 'showAuthSection', value: false}))} >
        </div>
      </div>
      </> }
    </>
  )
}


