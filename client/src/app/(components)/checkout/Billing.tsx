"use client";

import { useFormik } from 'formik'
import React from 'react'


export default function Billing() {

  // formik
  const handleSubmit = (values: any, actions: any) => {
    console.log('form');
  }
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      companyName: '',
      country: '',
      streetAdress: '',
      state: '',
      zipCode: '',
      phone: '',
      email: '',
    },
    onSubmit: handleSubmit,
  });
  return (
    <section className='flex flex-col justify-center items-center w-full md:w-4/5 lg:w-2/3
          gap-5' >

        <div className='w-full pb-5' >
        <h1 className='text-black text-xl font-bold text-start' >BILLING DETAILS</h1>
        </div>

        <form autoComplete='off'
              onSubmit={formik.handleSubmit}
            className='w-full flex flex-col gap-5'>

              <div className='flex gap-2 sm:gap-5 w-full' >
                {/* first name */}
                <div className='w-1/2 flex flex-col gap-2' >
                  <label htmlFor="firstName">First name *</label>
                  <input type="text" name='firstName'
                      value={formik.values.firstName}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
                </div>
                {/* last name */}
                <div className='w-1/2 flex flex-col gap-2' >
                  <label htmlFor="lastName">Last name *</label>
                  <input type="text" name='lastName'
                      value={formik.values.lastName}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
                </div>
              </div>

              {/* company name */}
              <div className='w-full flex flex-col gap-2' >
                  <label htmlFor="companyName">Company name (optional)</label>
                  <input type="text" name='companyName'
                      value={formik.values.companyName}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* country */}
              <div className='w-full flex flex-col gap-2' >
                  <label htmlFor="country">country *</label>
                  <input type="text" name='country'
                      value={formik.values.country}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* street adress */}
              <div className='w-full flex flex-col gap-2' >
                  <label htmlFor="streetAdress">Street adress *</label>
                  <input type="text" name='streetAdress'
                      value={formik.values.streetAdress}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* state */}
              <div className='w-full flex flex-col gap-2' >
                  <label htmlFor="state">state *</label>
                  <input type="text" name='state'
                      value={formik.values.state}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>


              {/* zip code */}
              <div className='w-full flex flex-col gap-2' >
                  <label htmlFor="zipCode">Zip code *</label>
                  <input type="text" name='zipCode'
                      value={formik.values.zipCode}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* phone */}
              <div className='w-full flex flex-col gap-2' >
                  <label htmlFor="phone">Phone *</label>
                  <input type="text" name='phone'
                      value={formik.values.phone}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>

              {/* email */}
              <div className='w-full flex flex-col gap-2' >
                  <label htmlFor="email">Email *</label>
                  <input type="text" name='email'
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      className='border border-gray-300
                      px-3 sm:px-5 py-2 sm:py-3 text-gray-400' />
              </div>


        </form>
    </section>
  )
}
