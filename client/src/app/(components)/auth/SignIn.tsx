'use client';

import { useLoginMutation } from '@/app/globalRedux/features/api/apiSlice';
import { useFormik } from 'formik';
import React, { useState } from 'react'

// icons
import { BiShow } from "react-icons/bi";
import { BiHide } from "react-icons/bi";



export default function SignIn() {
  // show/hide password
  const [showPassword, setShowPassword] = useState(false);


  // handle form
  interface FormValues {
    email: string,
    password: string,
  }
  
  const [login] = useLoginMutation()
  const handleSubmit = (values: FormValues, actions: any) => {
    console.log(values);  
    actions.setSubmitting(false);
    login({
      email_address: values.email,
      password: values.password
    })
  };
  
  const formik = useFormik<FormValues>({
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: handleSubmit,
  });

  // remembre me
  const [remembreMe, setRemembreMe] = useState(false);

  return (
    <form autoComplete="off"
          onSubmit={formik.handleSubmit}
          className='flex flex-col justify-center items-center gap-5' >
        
        {/* email */}
        <input type="email" name='email'
              placeholder='Email'
              value={formik.values.email}
              onChange={formik.handleChange}
              className='outline outline-1 outline-gray-300 px-8 py-3 text-sm
                  mt-10' />
        
        {/* password */}
        <div className="relative">
          <input
            type={`${showPassword ? 'text' : 'password'}`}
            name="password"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            className="outline outline-1 outline-gray-300 px-8 py-3 text-sm w-full"
          />
          <div className="absolute inset-y-0 right-3 flex items-center">
            {!showPassword ? 
            <BiHide className="text-gray-500 cursor-pointer"
                    onClick={()=> {setShowPassword(true)}} /> :
            <BiShow className="text-gray-500 cursor-pointer"
                    onClick={()=> {setShowPassword(false)}} /> }
          </div>
        </div>

        
        <div className='w-4/5 pl-1 flex flex-col gap-7 justify-start items-start' >
            {/* Remembre me */}
            <div className='flex gap-1' >
              <input type="checkbox" name="" id="" checked={remembreMe}
                    onClick={()=> {setRemembreMe(!remembreMe)}} />
              <h1 className='text-xs text-gray-400 cursor-pointer' 
                  onClick={()=> {setRemembreMe(!remembreMe)}}>Remember me</h1>
            </div>

            {/* Lost password  */}
            <button className='text-sm text-gray-400' >Lost Your password?</button>
        </div>
        
      
      
        <button type='submit' 
                className='w-4/5 py-4 text-white bg-black '>Submit</button>
      
    </form>
  )
}
