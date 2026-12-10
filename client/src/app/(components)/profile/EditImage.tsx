'use client';

import React, { useState } from 'react'


// icons
import { MdOutlineEdit } from "react-icons/md";

import { FaRegSave } from "react-icons/fa";
import { useFormik } from 'formik';
import Image from 'next/image';


export default function EditImage() {

    // handle show edit
    const [editPhoto, setEditPhoto] = useState(false);


  return (
        <div className='w-full border border-gray-300 px-3 sm:px-4 md:px-10 py-5 rounded-md relative 
                    shadow-md shadow-gray-500' >
                <div className='w-full h-32 flex items-center justify-between' >
                    <div className='flex gap-2 relative h-full items-center' >
                        <Image width={300} height={300} alt='Profile image'
                            src='/images/reviews/photo.jpg'
                            className='w-14 sm:w-20 h-14 sm:h-20 rounded-full'     />
                        
                        <div className='flex flex-col gap-1 text-sm sm:text-base' >
                            <h1>Rahmoun Fares</h1>
                            <h1>Algeria, Djelfa</h1>
                            {editPhoto &&
                            <input className="block w-3/5 sm:w-full text-xs sm:text-sm
                             text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400" 
                                 type="file" />}
                        </div>
                    </div>
                    
                    {editPhoto ?
                    <button className='w-14 sm:w-20 md:w-28 flex items-center justify-center gap-1
                         sm:gap-3 border border-green-600 py-1 sm:py-2
                            rounded-md text-green-600 text-xs sm:text-sm lg:text-base
                            absolute top-2 right-2'
                            onClick={()=> {setEditPhoto(false)}} >
                            <FaRegSave className='text-sm sm:text-xl' />
                            Save
                    </button> :

                    <button className='w-14 sm:w-20 md:w-28 flex items-center justify-center gap-1
                         sm:gap-3 border border-yellow-600 py-1 sm:py-2
                            rounded-md text-yellow-600 text-xs sm:text-sm lg:text-base
                            absolute top-2 right-2'
                            onClick={()=> {setEditPhoto(true)}} >
                            <MdOutlineEdit className='text-xl' />
                            Edit
                    </button> }
                </div>
        </div>
  )
}
