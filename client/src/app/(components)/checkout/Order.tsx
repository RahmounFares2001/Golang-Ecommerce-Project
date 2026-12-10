'use client';

import React, { useState } from 'react'
import CheckoutVisa from './VisaCheckout'

export default function Order() {

    // show visa
    const [showVisa, setShowVisa] = useState(false);
  return (
    <section className='w-full sm:px-10' >
        <h1 className='text-black text-xl sm:text-2xl font-bold text-start py-10' >Your order</h1>

        <div className='flex flex-col gap-5 text-gray-400 text-xs sm:text-sm md:text-base' >
            {/* 1 */}
            <div className='flex flex-col gap-4' >
                <div className='flex justify-start items-center font-bold' >
                    <h1 className='w-2/3' >Product</h1>
                    <h1 className='w-1/3'>Subtotal</h1>
                </div>
                <hr />
            </div>

            {/* 2 */}
            <div className='flex flex-col gap-4' >
                <div className='flex justify-start items-center' >
                    <h1 className='w-2/3' >Newspaper Storage
                        <span className='font-bold' >× 1</span></h1>
                    <h1 className='w-1/3'>$20</h1>
                </div>
                <hr />
            </div>

            <div className='flex flex-col gap-4' >
                <div className='flex justify-start items-center' >
                    <h1 className='w-2/3' >Newspaper Storage  
                            <span className='font-bold' >× 1</span>	</h1>
                    <h1 className='w-1/3'>$30</h1>
                </div>
                <hr />
            </div>

            {/* subtotal */}
            <div className='flex flex-col gap-4' >
                <div className='flex justify-start items-center' >
                    <h1 className='w-2/3 font-bold' >Subtotal</h1>
                    <h1 className='w-1/3'>$100</h1>
                </div>
                <hr />
            </div>

            {/* Shipping */}
            <div className='flex flex-col gap-4' >
                <div className='flex justify-start items-center' >
                    <h1 className='w-2/3 font-bold' >Shipping</h1>
                    
                    
                    <div className='text-xs sm:text-sm text-gray-400' >
                        <label className='flex gap-3 justify-start items-center pb-2' >
                            <input type="radio" name="shipping" value='free' />
                            Free shipping
                        </label>
                        <label className='flex gap-3 justify-start items-center pb-2'>
                            <input type="radio" name="shipping" value='local' />
                            Local pickup
                        </label>
                        <label className='flex gap-3 justify-start items-center pb-2'>
                            <input type="radio" name="shipping" value='vip' />
                            VIP shippint
                        </label>
                    </div>
                </div>
                <hr />
            </div>

            {/* total */}
            <div className='flex flex-col gap-4' >
                <div className='flex justify-start items-center' >
                    <h1 className='w-2/3 font-bold' >Total</h1>
                    <h1 className='w-1/3'>$100</h1>
                </div>
                <hr />
            </div>

            {/* payement mathod */}
            <div className='flex flex-col sm:gap-4 ' >
                <div className='flex justify-start items-center' >
                    <h1 className='w-1/2 sm:w-2/3 font-bold text-black text-xs sm:text-sm md:text-base' >Payement method</h1>
                    
                    <div className='w-1/2 sm:w-1/3 text-xs sm:text-sm md:text-base text-black font-bold ' >
                        <label className='flex gap-3 justify-start items-center pb-2' >
                            <input type="radio" name="pay" value='visa'
                                onClick={()=> setShowVisa(true)} />
                            Visa Card
                        </label>
                        <label className='flex gap-3 justify-start items-center pb-2'>
                            <input type="radio" name="pay" value='cash'
                                onClick={()=> setShowVisa(false)} />
                            Cash on delivery
                        </label>
                    </div>
                </div>
            </div>
           
           {/* visa  */}
           {showVisa &&
           <div className='flex justify-center items-center w-full' > 
            <CheckoutVisa />
           </div> }
            {/* submit */}
           <div className='flex flex-col gap-3 sm:gap-5' >
                <hr className='pb-2 sm:pb-5' />
                <h1 className='text-gray-400 text-xs' >Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our 
                    <span className='text-black cursor-pointer' > privacy policy</span>.</h1>

                {/* // submit */}
                <button className='text-white bg-black px-20 py-3 w-max' >PLACE ORDER</button>
           </div>
        </div>        
    </section>
  )
}
