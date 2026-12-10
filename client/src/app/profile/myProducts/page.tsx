'use client';
import React from 'react'

// components
import MobileSideBar from '@/app/(components)/profile/MobileSideBar';
import ProfileSideBar from '@/app/(components)/profile/ProfileSideBar';

//redux
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/globalRedux/store';
import Image from 'next/image';


import { productsData } from '@/app/(components)/home/productsData';
import { IoMenu } from 'react-icons/io5';


export default function Page() {
  // handle show side bar
  const dispatch = useDispatch();
    
  const showProfileSideBar = useSelector((state: RootState) => state.ui.showProfileSideBar);

  // 
  const products = productsData.slice(0,4);
  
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


      
      <main className='w-full h-full flex justify-center bg-gray-100 py-10'>
        <div className='w-11/12 sm:w-5/6 flex flex-col items-center gap-10'>

          <div className='flex justify-between items-center w-full' >
            <h1 className='text-2xl sm:text-3xl font-bold' >My Products</h1>

              <IoMenu className={`text-black text-4xl cursor-pointer
                lg:hidden`}
                onClick={()=> {dispatch(setUi({key: 'showProfileSideBar', value: true}))}} />
          </div>

          {/* cards */}
          <div className='grid grid-cols-1 lg:grid-cols-2 w-full gap-10
                place-items-center' >
            {products.map((product, index) => ( 
            <div className='flex flex-col gap-5 w-80 sm:w-96 shadow-md shadow-gray-400
                rounded-md cursor-pointer hover:scale-105 text-center'
                  key={index} > 
              <div className='flex justify-between items-center border-b py-2
                text-sm px-5' >
                <h1 className='text-green-600' >Livered</h1>
                <h1 className='text-gray-400' >19 january 2023</h1>
              </div>
              
              <div className='flex gap-2 sm:gap-5 px-5' >
                <div className='w-2/5' >
                  <Image width={300} height={300} alt='Product'
                    src='/images/products/chrome/Elegant Pendant/1.jpg'
                    className='w-24 h-24 sm:w-32 sm:h-32' />
                </div>

                <div className='flex flex-col text-sm gap-7 justify-start w-3/5' >
                  <h1>Elegant Pendant</h1>
                  <div className='flex items-center justify-between' >
                    <h1>US $50</h1>
                    <h1>x1</h1>
                  </div>
                </div>
                
              </div>
            </div>
            ))}
          </div>

        </div>
      </main>
    </>
  )
}
