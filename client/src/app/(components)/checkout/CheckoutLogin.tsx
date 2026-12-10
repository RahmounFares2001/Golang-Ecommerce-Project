'use client';

import { useFormik } from 'formik';
import React, { useState } from 'react';

// icons
import { BiShow } from "react-icons/bi";
import { BiHide } from "react-icons/bi";


export default function CheckoutLogin() {
  // show login
  const [showLogin, setShowLogin] = useState(false);

  // remembre me
  const [remembreMe, setRemembreMe] = useState(false);

  // handle login submit
  const handleLoginSubmit = (values: any, actions: any) => {

  };

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: handleLoginSubmit,
  });

  // show/hide password
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className='flex flex-col gap-10' >
    <div className='w-full text-sm text-gray-500 
        flex justify-between items-center border border-gray-300
        px-10 py-7' >
      <h1>Returning customer?</h1>
      <button className='font-bold hover:text-black'
          onClick={()=> {setShowLogin(!showLogin)}} >Click here to login</button>
    </div>

    {showLogin &&
    <form onSubmit={formik.handleSubmit}
        className='flex flex-col gap-6' >
      <h1 className='text-sm text-gray-400' >If you have shopped with us before, please enter your details below. If you are a new customer, please proceed to the Billing section.</h1>

      {/* email */}
      <div className='flex flex-col gap-1' >
        <label htmlFor="email" className='text-black' >Email *</label>
        <input type="email" name='email'
              className='px-7 py-3 border border-gray-300'
              value={formik.values.email}
              onChange={formik.handleChange} />
      </div>

      {/* password  */}
      <div className="relative">
        <div className='flex flex-col gap-1' >
          <label htmlFor="password" className='text-black' >Password *</label>
          <input type={`${showPassword ? 'text' : 'password'}`} name='password'
                className='px-7 py-3 border border-gray-300'
                value={formik.values.password}
                onChange={formik.handleChange} />
        </div>

        <div className="absolute top-1/2 right-3 flex items-center text-2xl">
              {!showPassword ? 
              <BiHide className="text-gray-500 cursor-pointer"
                      onClick={()=> {setShowPassword(true)}} /> :
              <BiShow className="text-gray-500 cursor-pointer"
                      onClick={()=> {setShowPassword(false)}} /> }
        </div>
      </div>

      <div className='flex gap-10 items-center' >
        {/* Remembre me */}
        <div className='flex gap-1' >
              <input type="checkbox" name="" id="" checked={remembreMe}
                    onClick={()=> {setRemembreMe(!remembreMe)}} />
              <h1 className='text-sm text-gray-400 cursor-pointer' 
                  onClick={()=> {setRemembreMe(!remembreMe)}}>Remember me</h1>
        </div>

        {/* submit */}
        <button className='text-white bg-black tracking-wide 
              px-8 py-2'
              type='submit'  >LOGIN</button>
      </div>
    </form> }
    </div>
  )
}
