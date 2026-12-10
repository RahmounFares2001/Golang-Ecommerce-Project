"use client";

import { setUi } from '@/app/globalRedux/features/ui/uiSlice';
import { RootState } from '@/app/globalRedux/store';
import { useFormik } from 'formik';
import Image from 'next/image';
import React, { useRef } from 'react'
import { IoMdMenu } from 'react-icons/io';
import { useDispatch, useSelector } from 'react-redux';

export default function Page() {

    // formik
    const handleSubmit = (values: any, actions: any) => {
        console.log('form');
    }
    const formik = useFormik({
        initialValues: {
        name: '',
        price: '',
        stock: '',
        category: '',
        weight: '',
        demontions: '',
        description: '',
        },
        onSubmit: handleSubmit,
    });
    // name, price, description, stock, category: select, weight, demontion,


    // handle image input
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
      fileInputRef.current?.click();
    };

    // show side bar
  const dispatch = useDispatch();
  const showSideBar = useSelector((state: RootState)=> state.ui.showAdminSideBar);
  return (
    <div className='w-full px-3 sm:px-10 md:px-16 py-8 sm:py-10
      flex flex-col gap-6 '>

        {/* show side bar  */}
        <div className='border px-10 py-10 rounded-md shadow-md shadow-gray-500' >
        <div className='flex gap-10 items-center' >
            <IoMdMenu className='text-4xl cursor-pointer'
                    onClick={()=> {dispatch(setUi({key: 'showAdminSideBar', value:!showSideBar}))}} />
            <h1 className='text-2xl font-bold test-start py-5' >Add Product</h1>
        </div>

        {/* form */}
        <form autoComplete='off'
              onSubmit={formik.handleSubmit}
            className='w-full grid grid-cols-2 gap-5'>

              {/* name */}
              <div className='col-span-2 md:col-span-1 w-full flex flex-col gap-2' >
                  <label htmlFor="name">Name *</label>
                  <input type="text" name='name'
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* price */}
              <div className='col-span-2 md:col-span-1 w-full flex flex-col gap-2' >
                  <label htmlFor="price">Price *</label>
                  <input type="text" name='price'
                      value={formik.values.price}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* stock */}
              <div className='col-span-2 md:col-span-1 w-full flex flex-col gap-2' >
                  <label htmlFor="stock">Stock *</label>
                  <input type="text" name='streetAdress'
                      value={formik.values.stock}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* category */}
              <div className='col-span-2 md:col-span-1 w-full flex flex-col gap-2' >
                  <label htmlFor="category">Category *</label>
                  <input type="text" name='category'
                      value={formik.values.category}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>


              {/* weight */}
              <div className='col-span-2 md:col-span-1 w-full flex flex-col gap-2' >
                  <label htmlFor="weight">Weight *</label>
                  <input type="text" name='weight'
                      value={formik.values.weight}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* demontions */}
              <div className='col-span-2 md:col-span-1 w-full flex flex-col gap-2' >
                  <label htmlFor="demontions">Demontions *</label>
                  <input type="text" name='demontions'
                      value={formik.values.demontions}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* description */}
              <div className='col-span-2 w-full flex flex-col gap-2' >
                  <label htmlFor="description">Description *</label>
                  <textarea name='description'
                      value={formik.values.description}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>
            
            {/*       images          */}
            {/* image 1 */}
              <div className='col-span-2 flex justify-center' >
                <div className='flex flex-col gap-2 relative w-52 h-52' >
                    <h1 className='text-center font-bold text-sm md:text-base' >Image 01</h1>
                    <Image width={300} height={300} alt='Product'
                            src='/images/products/chrome/Elegant Pendant/1.jpg'
                            className='w-full h-full cursor-pointer' />

                    <div onClick={handleClick}
                        className="flex items-center justify-center
                            bg-yellow-600 cursor-pointer hover:bg-yellow-800 
                            px-3 py-1 w-max rounded-md
                            absolute top-9 right-1"  >
                            <span className="text-gray-100 text-sm">Upload</span>
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                            }}
                            />
                    </div>
                </div>
              </div>

              {/* image 1 */}
              <div className='col-span-2 md:col-span-1 flex justify-center pt-20' >
                <div className='flex flex-col gap-2 relative w-52 h-52' >
                    <h1 className='text-center font-bold text-sm md:text-base' >Image 02</h1>
                    <Image width={300} height={300} alt='Product'
                            src='/images/products/chrome/Elegant Pendant/1.jpg'
                            className='w-full h-full cursor-pointer' />

                    <div onClick={handleClick}
                        className="flex items-center justify-center
                            bg-yellow-600 cursor-pointer hover:bg-yellow-800 
                            px-3 py-1 w-max rounded-md
                            absolute top-9 right-1"  >
                            <span className="text-gray-100 text-sm">Upload</span>
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                            }}
                            />
                    </div>
                </div>
              </div>

              {/* image 3 */}
              <div className='col-span-2 md:col-span-1 flex justify-center pt-20' >
                <div className='flex flex-col gap-2 relative w-52 h-52' >
                    <h1 className='text-center font-bold text-sm md:text-base' >Image 03</h1>

                    <Image width={300} height={300} alt='Product'
                            src='/images/products/chrome/Elegant Pendant/1.jpg'
                            className='w-full h-full cursor-pointer' />

                    <div onClick={handleClick}
                        className="flex items-center justify-center
                            bg-yellow-600 cursor-pointer hover:bg-yellow-800 
                            px-3 py-1 w-max rounded-md
                            absolute top-9 right-1"  >
                            <span className="text-gray-100 text-sm">Upload</span>
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                            }}
                            />
                    </div>
                </div>
              </div>

               {/* image 4 */}
               <div className='col-span-2 md:col-span-1 flex justify-center pt-20' >
                <div className='flex flex-col gap-2 relative w-52 h-52' >
                    <h1 className='text-center font-bold text-sm md:text-base' >Image 03</h1>

                    <Image width={300} height={300} alt='Product'
                            src='/images/products/chrome/Elegant Pendant/1.jpg'
                            className='w-full h-full cursor-pointer' />

                    <div onClick={handleClick}
                        className="flex items-center justify-center
                            bg-yellow-600 cursor-pointer hover:bg-yellow-800 
                            px-3 py-1 w-max rounded-md
                            absolute top-9 right-1"  >
                            <span className="text-gray-100 text-sm">Upload</span>
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                            }}
                            />
                    </div>
                </div>
              </div>

               {/* image 5 */}
               <div className='col-span-2 md:col-span-1 flex justify-center pt-20' >
                <div className='flex flex-col gap-2 relative w-52 h-52' >
                    <h1 className='text-center font-bold text-sm md:text-base' >Image 03</h1>

                    <Image width={300} height={300} alt='Product'
                            src='/images/products/chrome/Elegant Pendant/1.jpg'
                            className='w-full h-full cursor-pointer' />

                    <div onClick={handleClick}
                        className="flex items-center justify-center
                            bg-yellow-600 cursor-pointer hover:bg-yellow-800 
                            px-3 py-1 w-max rounded-md
                            absolute top-9 right-1"  >
                            <span className="text-gray-100 text-sm">Upload</span>
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                            }}
                            />
                    </div>
                </div>
              </div>
            
            <div className='col-span-2 flex justify-center pt-14 pb-10' >
                <button type='submit'
                    className='w-96 py-2 text-xl
                    rounded-md shadow-md shadow-gray-500 bg-black text-white'>Submit</button>
            </div>

        </form>
        
    </div>
    </div>
  )
}