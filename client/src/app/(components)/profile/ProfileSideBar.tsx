'use client';

import Link from 'next/link'
import React, { useEffect, useState } from 'react'

// icons
import { CgProfile } from "react-icons/cg";
import { MdProductionQuantityLimits } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { VscLock } from "react-icons/vsc";
import { IoLogOutOutline } from "react-icons/io5";
import { AiOutlineHome } from "react-icons/ai";


import { IoMenu } from "react-icons/io5";
import { IoCloseSharp } from "react-icons/io5";

// redux
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/globalRedux/store';
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';
import { useRouter } from 'next/navigation';


export default function ProfileSideBar() {

  const [pathname, setPathname] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPathname(window.location.pathname);
    }
  }, [pathname]);
  console.log(pathname);


  // handle show side bar
  const dispatch = useDispatch();
  const showProfileSideBar = useSelector((state: RootState) => state.ui.showProfileSideBar);

  return (
    <div className={`w-24 hidden lg:block
      h-[100] relative bg-gray-100 `} >
        <div className={`${showProfileSideBar ? 'w-2/5' : 'w-24'}  h-screen bg-black py-10 gap-5
          fixed flex flex-col items-center shadow-xl shadow-gray-400 z-50`} >

        {/* manu */}
        {showProfileSideBar ? 
        <IoCloseSharp className={`text-white  text-4xl cursor-pointer`}
            onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: false}))}} /> 
              :
        <IoMenu className={`text-white  text-4xl cursor-pointer`}
            onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: true}))}} /> 
        }
        
          

          {/* back to home */}
        <Link href='/' 
            className={`w-full px-5 py-3 text-center 
              flex justify-center gap-3 items-center group relative
              ${pathname == '/' ? 'text-black bg-white' :
                 'text-white bg-black hover:text-black hover:bg-white '} `}
            onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: false}))}} >

              <AiOutlineHome className={` ${pathname == '/' ? 'text-black'
                          : 'text-white group-hover:text-black '}
                    text-xl `} />
              {showProfileSideBar && 'Back to Home'}
              {!showProfileSideBar &&
              <div className='hidden group-hover:flex absolute w-max px-11 bg-white h-full top-0 -right-32 justify-center items-center
                text-gray-950 rounded-r-full border-t border-b border-r shadow-2xl shadow-gray-900'>
                  Home
              </div> }

          </Link>
        
        
        {/* profile */}
        <Link href='/profile' 
            className={`w-full py-3 text-center 
              flex gap-3 justify-center items-center group relative
              ${pathname == '/profile' ? 'text-black bg-white ' :
                 'text-white bg-black hover:text-black hover:bg-white '} `}
            onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: false}))}} >

              <CgProfile className={` ${pathname == '/profile' ? 'text-black'
                          : 'text-white group-hover:text-black '}
                    text-xl `} />
              {showProfileSideBar && 'My Profile'}
              {!showProfileSideBar &&
              <div className='hidden group-hover:flex absolute w-max px-9 bg-white h-full top-0 -right-36 justify-center items-center
                text-gray-950 rounded-r-full border-t border-b border-r shadow-2xl shadow-gray-900'>
                  My Profile
              </div> }

          </Link>

        {/* my products */}
        <Link href='/profile/myProducts' 
            className={`w-full py-3 text-center 
            flex justify-center gap-3 items-center group relative
            ${pathname == '/profile/myProducts' ? 'text-black bg-white ' :
               'text-white bg-black hover:text-black hover:bg-white '} `}
            onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: false}))}} >

              <MdProductionQuantityLimits 
                    className={` ${pathname == '/profile/myProducts' ? 'text-black'
                          : 'text-white group-hover:text-black '}
                    text-xl `} />
              {showProfileSideBar && 'My Products'}
              {!showProfileSideBar &&
              <div className='hidden group-hover:flex absolute w-max px-9 bg-white h-full top-0 -right-40 justify-center items-center
                text-gray-950 rounded-r-full border-t border-b border-r shadow-2xl shadow-gray-900'>
                  My Products
              </div> }

          </Link>

        {/* wish list */}
        <Link href='/wishList' 
            className={`w-full py-3 text-center 
              flex justify-center gap-3 items-center group relative
              ${pathname == '/profile/wishList' ? 'text-black bg-white ' :
                 'text-white bg-black hover:text-black hover:bg-white '} `}
            onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: false}))}} >
              
              <FaRegHeart className={` ${pathname == '/profile/wishList' ? 'text-black'
                          : 'text-white group-hover:text-black '}
                    text-xl `} />
              {showProfileSideBar && 'Wish List'}
              {!showProfileSideBar &&
              <div className='hidden group-hover:flex absolute w-max px-8 bg-white h-full top-0 -right-32 justify-center items-center
                text-gray-950 rounded-r-full border-t border-b border-r shadow-2xl shadow-gray-900'>
                  Wish List
              </div> }

          </Link>

        {/* security */}
        <Link href='/profile/security' 
            className={`w-full py-3 text-center 
              flex justify-center gap-3 items-center group relative
              ${pathname == '/profile/security' ? 'text-black bg-white ' :
                 'text-white bg-black hover:text-black hover:bg-white '} `}
            onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: false}))}} >

              <VscLock className={` ${pathname == '/profile/security' ? 'text-black'
                          : 'text-white group-hover:text-black '}
                    text-xl `} />
              {showProfileSideBar && 'Security'}
              {!showProfileSideBar &&
              <div className='hidden group-hover:flex absolute w-max px-9 bg-white h-full top-0 -right-32 justify-center items-center
                text-gray-950 rounded-r-full border-t border-b border-r shadow-2xl shadow-gray-900'>
                  Security
              </div> }

          </Link>
        
      

        <button 
            className={`w-full py-3 text-center 
              flex justify-center gap-3 items-center group relative
              ${pathname == '/logout' ? 'text-black bg-white ' :
                 'text-white bg-black hover:text-black hover:bg-white '}  `}  >
              <IoLogOutOutline className={`${!showProfileSideBar && 'text-white' } text-xl
                group-hover:text-black `} />
              {showProfileSideBar && 'Logout'}
              {!showProfileSideBar &&
              <div className='hidden group-hover:flex absolute w-max px-10 bg-white h-full top-0 -right-32 justify-center items-center
                text-gray-950 rounded-r-full border-t border-b border-r shadow-2xl shadow-gray-900'>
                  Logout
              </div> }
          </button>
        
        </div>
    </div>
  )
}
