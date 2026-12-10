"use client";

import { setUi } from '@/app/globalRedux/features/ui/uiSlice';
import { RootState } from '@/app/globalRedux/store';
import { useFormik } from 'formik';
import Image from 'next/image';
import React from 'react'

// icons
import { IoClose } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';



export default function EditStock(params: any) {
    // product id from url
    const productName = params.params;

    // dispatch
    const dispatch = useDispatch();
    
    // formik
    const handleSubmit = (values: any, actions: any) => {
        console.log('form');
    }
    const formik = useFormik({
        initialValues: {
            stock: '',
        },
        onSubmit: handleSubmit,
    });

  return (
    <div className='w-3/12 h-max bg-white pb-10 pt-24 rounded-md shadow-md shadow-gray-500 relative' >
        {/* form */}
        <form autoComplete='off'
              onSubmit={formik.handleSubmit}
            className='w-full flex flex-col items-center gap-5 '>

              <IoClose className='absolute top-5 right-7 text-4xl cursor-pointer'
                    onClick={()=> {dispatch(setUi({key: 'showAdminEditStock', value: false}))}} />

              <h1 className='absolute top-5 left-7 text-2xl font-bold' >Edit Stock</h1>

              {/* name */}
              <div className='w-4/5 flex gap-4 items-center justify-between' >
                  <label htmlFor="name">Product Name</label>
                  <Image width={300} height={300} alt='Product'
                            src='/images/products/chrome/Elegant Pendant/1.jpg'
                            className='w-20 h-20 cursor-pointer' />
              </div>

             

              {/* stock */}
              <div className='w-4/5 flex flex-col gap-2' >
                  <label htmlFor="stock">Stock *</label>
                  <input type="number" name='stock'
                      value={formik.values.stock}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

            
            {/* image 1 */}
                    

            
                <button type='submit'
                    className='w-4/5 py-2 text-xl mt-7 hover:bg-gray-950 
                    rounded-md shadow-md shadow-gray-500 bg-black text-white'>Edit</button>

        </form>
    </div>
  )
}
