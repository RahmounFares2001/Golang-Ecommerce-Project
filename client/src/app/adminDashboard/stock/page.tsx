"use client";




import EditStock from '@/app/(components)/adminDashboard/stock/EditStock';
import SearchBar from '@/app/(components)/adminDashboard/stock/SearchBar';
import StockTable from '@/app/(components)/adminDashboard/stock/StockTable';
// redux
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';
import { RootState } from '@/app/globalRedux/store';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react'

// icon
import { IoMdMenu } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';


export default function Page() {

  // search query
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  console.log(searchQuery);

  // show side bar
  const dispatch = useDispatch();
  const showSideBar = useSelector((state: RootState)=> state.ui.showAdminSideBar);
  // show edit stock
  const showAdminEditStock = useSelector((state: RootState)=> state.ui.showAdminEditStock);



  return (
    <div className='w-full h-[100vh] px-3 sm:px-10 md:px-16 py-8 sm:py-10
      flex flex-col' >

      <div className='border-t border-x  px-5 py-5  
       flex flex-col gap-5' >

        {/* Search bar */}
        <div className='flex flex-col md:flex-row justify-between md:items-center
              gap-5 md:gap-0' >
            <div className='flex gap-10 items-center' >
              <IoMdMenu className='text-4xl cursor-pointer'
                  onClick={()=> {dispatch(setUi({key: 'showAdminSideBar', value:!showSideBar}))}} />
              <h1 className='text-2xl' >Stock</h1>
            </div>
            <SearchBar />
          </div>

          {/* add product and filter */}
          <div className='flex justify-between items-center text-sm' >

            {/* filter */}
            <div className='flex gap-3 items-center' >
              <h1>Availability</h1>
              <select id="availability" name="availability" 
                className="mt-1 block w-full px-5 py-1 border border-gray-300
                rounded-md shadow-sm focus:outline-none
                  sm:text-sm">
                  <option value="all">All</option>
                  <option value="inStock">In Stock</option>
                  <option value="outOfStock">Out of Stock</option>
              </select>
            </div>

          </div>
      </div>
      

      {/* table */}
      <StockTable searchQuery={searchQuery} />

      {showAdminEditStock &&
      <div className='fixed w-full h-[100vh] bg-black/70 top-0 left-0 z-40'
            onClick={()=> {dispatch(setUi({key: 'showAdminEditStock', value: false}))}} >
      </div> }

      {showAdminEditStock && 
      <div className='fixed w-full h-[100vh] top-0 left-0 flex justify-center items-center
          z-50' >
        <EditStock />
      </div> }

    </div>
  )
}