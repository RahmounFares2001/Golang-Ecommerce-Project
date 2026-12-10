'use client';

import React, { useState } from 'react'

// formik
import { Formik, useFormik } from 'formik'

// icons
import { BiShow } from "react-icons/bi";
import { BiHide } from "react-icons/bi";
import { CreateUserRequest, useCreateUserMutation } from '@/app/globalRedux/features/api/apiSlice';


export default function SignUp() {
  // show/hide password
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);


  // handle form
  interface FormValues {
    username: string,
    email: string,
    password: string,
    repeatPassword: string,
  }

  const [createUser] = useCreateUserMutation()
  const handleSubmit = (values: FormValues, actions: any) => {
    actions.setSubmitting(false);
    createUser({
      email_address: values.email,
      username: values.username,
      phone_number: "",
      password: values.password
    })
  };

  const formik = useFormik<FormValues>({
    initialValues: {
      username: '',
      email: '',
      password: '',
      repeatPassword: '',
    },
    onSubmit: handleSubmit,
  });
  


  return (
    <form autoComplete="off"
          onSubmit={formik.handleSubmit}
          className='flex flex-col justify-center items-center gap-3' >
        {/* username */}
        <input type="text" name='username'
              placeholder='User Name'
              value={formik.values.username}
              onChange={formik.handleChange}
              className='outline outline-1 outline-gray-300 px-8 py-3 text-sm
                  ' />
        
        {/* email */}
        <input type="email" name='email'
              placeholder='Email'
              value={formik.values.email}
              onChange={formik.handleChange}
              className='outline outline-1 outline-gray-300 px-8 py-3 text-sm
                  ' />
        
        {/* password */}
        <div className="relative">
          <input
            type={`${showPassword ? 'text' : 'password'}`}
            name="password"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            className="outline outline-1 outline-gray-300 px-8 py-3 text-sm"
          />
          <div className="absolute inset-y-0 right-3 flex items-center">
            {!showPassword ? 
            <BiHide className="text-gray-500 cursor-pointer"
                    onClick={()=> {setShowPassword(true)}} /> :
            <BiShow className="text-gray-500 cursor-pointer"
                    onClick={()=> {setShowPassword(false)}} /> }
          </div>
        </div>
        
        
        {/* repeate password */}
        <div className="relative">
          <input
            type={`${showRepeatPassword ? 'text' : 'password'}`}
            name="repeatPassword"
            placeholder="Repeat Password"
            value={formik.values.repeatPassword}
            onChange={formik.handleChange}
            className="outline outline-1 outline-gray-300 px-8 py-3 text-sm"
          />
          <div className="absolute inset-y-0 right-3 flex items-center">
            {!showRepeatPassword ? 
            <BiHide className="text-gray-500 cursor-pointer"
                    onClick={()=> {setShowRepeatPassword(true)}} /> :
            <BiShow className="text-gray-500 cursor-pointer"
                    onClick={()=> {setShowRepeatPassword(false)}} /> }
          </div>
        </div>
        
        <h1 className='text-xs text-gray-400 px-10 pt-2 pb-1' >Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our 
              <span className='cursor-pointer text-black' > privacy policy</span>.</h1>
        <button type='submit' 
                className='w-4/5 py-4 text-white bg-black'>Submit</button>
      
    </form>
  )
}
