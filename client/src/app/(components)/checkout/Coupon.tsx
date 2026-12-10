"use client";

import { useFormik } from 'formik';
import React, { useState } from 'react'

export default function Coupon() {
  // show login
  const [showCoupon, setShowCoupon] = useState(false);



  // handle login submit
  interface FormValues {
    coupon: string,
  }

  const handleSubmit = (values: FormValues, actions: any) => {
    console.log(values);  
    actions.setSubmitting(false);
  };
  

  const formik = useFormik<FormValues>({
    initialValues: {
      coupon: '',
    },
    onSubmit: handleSubmit,
  });
  return (
    <div className='flex flex-col gap-10' >
    <div className='w-full text-sm text-gray-500 
        flex justify-between items-center border border-gray-300
        px-10 py-7' >
      <h1>Have a coupon?</h1>
      <button className='font-bold hover:text-black'
          onClick={()=> {setShowCoupon(!showCoupon)}} >Click here to enter your code</button>
    </div>

    {showCoupon &&
    <form onSubmit={formik.handleSubmit}
          autoComplete="off"
        className='flex flex-col gap-6' >
      <h1 className='text-sm text-gray-400' >If you have a coupon code, please apply it below.</h1>

      {/* coupon */}
      <div className='flex flex-col gap-1' >
        <label htmlFor="coupon" className='text-black' >coupon</label>
        <input type="text" name='coupon'
              className='px-7 py-3 border border-gray-300'
              value={formik.values.coupon}
              onChange={formik.handleChange} />
      </div>

      {/* submit */}
      <button className='text-white bg-black tracking-wide 
            px-8 py-2 w-max'
            type='submit'  >APPLY COUPON</button>

    </form> }
    </div>
  )
}
