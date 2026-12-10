"use client";

import React, { useState } from 'react'


// icons
import { IoIosArrowDown } from "react-icons/io";

// wilayas
import wilayas from '../../wilayasData';


export default function CartTotal() {

    // handle change adress
    interface ChangeAdressInterface  {
        country: string,
        state: string,
        zipCode: number | string,
        personalAdress: string
    };

    // new adress 
    const [newAdress, setNewAdress] = useState<ChangeAdressInterface>({
        country: '',
        state: '',
        zipCode: 0,
        personalAdress: '',
    });


    
  return (
    <>
    <h1 className='text-black text-2xl' >Cart totals</h1>

    <div className='flex flex-col gap-5' >
        
        <div className='flex gap-14 items-start' >
            <h1 className='text-black font-bold' >Subtotal</h1>
            <h1 className='text-sm text-gray-400' >$114</h1>
        </div>

        <div className='flex gap-10 sm:gap-14 items-start' >
            <h1 className='text-black font-bold' >Shipping</h1>
            <div className='text-xs sm:text-sm text-gray-500' >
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

        {/* shipping */}
        <div className='flex flex-col items-end gap-5' >
            <h1 className='text-sm text-gray-400' >Shipping to <span className='font-bold' >Algeria.</span></h1>
        </div>

        {/* process checkout */}
        <div className='flex flex-col gap-4 pt-5' >
            <hr />
            <div className='flex justify-between sm:text-xl' >
                <h1 className='text-black' >TOTAL</h1>
                <h1 className='text-black font-bold' >$300</h1>
            </div>

            <button className='bg-black text-white w-full py-3 text-sm sm:text-base' >Proceed to checkout</button>
        </div>
    </div>
        
    </>
  )
}