"use client";

import { useFormik } from 'formik';
import React, { useState } from 'react'

// icons
import { MdOutlineEdit } from "react-icons/md";

import { FaRegSave } from "react-icons/fa";


export default function EditProfileAddress() {

    // handle edit
    const [editPersonalInformations, setEditPersonalInformations] = useState(false);

    // formik
    const handleSubmit = (values: any, actions: any) => {
        console.log('form');
    }
    const formik = useFormik({
        initialValues: {
            country: '',
            streetAdress: '',
            state: '',
            zipCode: ''
        },
        onSubmit: handleSubmit,
    });

  return (
    <div className='w-full border border-gray-300 px-3 sm:px-4 md:px-10 py-10 rounded-md relative
                    flex flex-col gap-8 shadow-md shadow-gray-500' >
                <h1 className='text-black text-xl' >Adsress</h1>
                <div className='w-full h-max flex items-center justify-between' >
                    <form autoComplete='off'
                            onSubmit={formik.handleSubmit}
                            className='w-full sm:w-3/5 flex flex-col gap-5'>

                            {/* Street address */}
                            <div className='w-full flex flex-col gap-2' >
                                <label htmlFor="streetAdress">Street Address</label>
                                <input type="text" name='streetAdress'
                                    value={formik.values.streetAdress}
                                    onChange={formik.handleChange}
                                    className={`px-3 sm:px-5 py-2 sm:py-3 text-gray-400
                                        rounded-md 
                                        ${editPersonalInformations? 'bg-gray-50 border border-gray-300' :
                                             'bg-gray-100'}`}
                                        disabled={!editPersonalInformations} />
                            </div>

                            <div className='flex gap-2 sm:gap-5 w-full' >
                                {/* Country */}
                                <div className='w-1/2 flex flex-col gap-2' >
                                <label htmlFor="country">Country</label>
                                <input type="text" name='country'
                                    value={formik.values.country}
                                    onChange={formik.handleChange}
                                    className={`px-3 sm:px-5 py-2 sm:py-3 text-gray-400
                                    rounded-md 
                                    ${editPersonalInformations? 'bg-gray-50 border border-gray-300' :
                                         'bg-gray-100'}`}
                                    disabled={!editPersonalInformations} />
                                </div>
                                {/* state */}
                                <div className='w-1/2 flex flex-col gap-2' >
                                <label htmlFor="state">State</label>
                                <input type="text" name='state'
                                    value={formik.values.state}
                                    onChange={formik.handleChange}
                                    className={`px-3 sm:px-5 py-2 sm:py-3 text-gray-400
                                        rounded-md
                                        ${editPersonalInformations? 'bg-gray-50 border border-gray-300' :
                                             'bg-gray-100'}`}
                                        disabled={!editPersonalInformations} />
                                </div>
                            </div>

                            
                            {/* zip code */}
                            <div className='w-full flex flex-col gap-2' >
                                <label htmlFor="zipCode">Zip Code</label>
                                <input type="text" name='zipCode'
                                    value={formik.values.zipCode}
                                    onChange={formik.handleChange}
                                    className={`px-3 sm:px-5 py-2 sm:py-3 text-gray-400
                                        rounded-md 
                                        ${editPersonalInformations? 'bg-gray-50 border border-gray-300' :
                                             'bg-gray-100'}`}
                                        disabled={!editPersonalInformations} />
                            </div>

                    </form>
                    
                    <div className='flex items-start' >
                    {editPersonalInformations ?
                    <button className='w-14 sm:w-20 md:w-28 flex items-center justify-center gap-1
                         sm:gap-3 border border-green-600 py-1 sm:py-2
                            rounded-md text-green-600 text-xs sm:text-sm lg:text-base
                            absolute top-2 right-2'
                            onClick={()=> {setEditPersonalInformations(false)}} >
                            <FaRegSave className='text-xl' />
                            Save
                    </button> :

                    <button className='w-14 sm:w-20 md:w-28 flex items-center justify-center gap-1
                         sm:gap-3 border border-yellow-600 py-1 sm:py-2
                            rounded-md text-yellow-600 text-xs sm:text-sm lg:text-base
                            absolute top-2 right-2'
                            onClick={()=> {setEditPersonalInformations(true)}} >
                            <MdOutlineEdit className='text-xl ' />
                            Edit
                    </button> }
                    </div>
                </div>
        </div>
  )
}
