"use client";

import React, { useState } from 'react'

// icons 
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";


// redux
import { useDispatch, useSelector } from 'react-redux';
import { setCategory } from '@/app/globalRedux/features/product/productSlice';
import { AppDispatch, RootState } from '@/app/globalRedux/store';


export default function HomeFilter() {
  const [openCategories, setOpenCategories] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  // handle category 
  const productCategory = useSelector((state: RootState) => state.product.homeChosenCategory);


  return (
    <>
      <div className='hidden sm:flex gap-10 justify-start tracking-widest' >
          <button className={`${productCategory == 'all' ? 'text-black' : 'text-gray-500' } `} 
                  onClick={()=> {dispatch(setCategory('all'))}}>All</button>

          <button className={`${productCategory == 'chrome' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {dispatch(setCategory('chrome'))}} >Chrome</button>

          <button className={`${productCategory == 'concrete' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {dispatch(setCategory('concrete'))}} >Concrete</button>

          <button className={`${productCategory == 'chrome' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {dispatch(setCategory('chrome'))}}>Chrome</button>

          <button className={`${productCategory == 'concrete' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {dispatch(setCategory('concrete'))}}>Concrete</button>
      </div>

      <div className='sm:hidden flex flex-col justify-start gap-3' >
        <button className='flex gap-3 items-center'
                onClick={()=> {setOpenCategories(!openCategories)}} >
              CATEGORIES 
              {openCategories ? 
              <IoIosArrowUp className='inline text-xl' /> :
              <IoIosArrowDown className='inline text-xl' />  }
        </button>

        {openCategories &&
        <div className='flex flex-col items-start pl-10 gap-2' >
          <button className={`${productCategory == 'all' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {setOpenCategories(!openCategories)
                                dispatch(setCategory('all'))}}>All</button>

          <button className={`${productCategory == 'chrome' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {setOpenCategories(!openCategories)
                                dispatch(setCategory('chrome'))
                  }}>Chrome</button>

          <button className={`${productCategory == 'concrete' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {setOpenCategories(!openCategories)
                                dispatch(setCategory('concrete'))
                  }}>Concrete</button>

          <button className={`${productCategory == 'chrome' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {setOpenCategories(!openCategories)
                                dispatch(setCategory('chrome'))
                  }}>Chrome</button>
                  
          <button className={`${productCategory == 'concrete' ? 'text-black' : 'text-gray-500' } `}
                  onClick={()=> {setOpenCategories(!openCategories)
                                dispatch(setCategory('concrete'))
                  }}>Concrete</button>
        </div> }
        
      </div>
    </>
  )
}
