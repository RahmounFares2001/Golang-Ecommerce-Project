"use client";

import React, { useState } from 'react';
import Image from 'next/image';



// products data
import { productsData } from '../../home/productsData';

// icons
import { IoMdClose } from "react-icons/io";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";



export default function ShoppingCart() {

    // shopping products
    const shoppingProducts = productsData.slice(0,4);


    // Quantity
    const [productQuantity, setProductQuantity] = useState(1);

    // Total
    const totalPrice = shoppingProducts.reduce((sum, product) => sum + product.price, 0);

  return (
    <>
        <h1 className='text-2xl text-black font-bold pb-14' >Shopping Cart</h1>

        <div className='flex flex-col gap-5 justify-between w-full' >
        {shoppingProducts.map((product, index) => (
        <div key={index}
             className='flex flex-col gap-5 w-full'>

            <div  className='flex gap-5 justify-between items-center' >
                <div className='w-1/12 md:w-3/12 flex gap-3 justify-center items-center' >
                    <IoMdClose className='text-2xl text-gray-400 cursor-pointer' />
                    <Image width={400} height={400} alt='image'
                        src={product.src}
                        className='w-24 h-28 cursor-pointer hidden sm:inline' />
                </div>

                <button className='w-5/12 md:w-4/12 text-xs md:text-base' >{product.name}</button>

                <h1 className='w-1/12 text-gray-400 text-sm' >${product.price}</h1>

                {/* Quantity */}
                <div className='w-3/12 h-full bg-white border border-gray-200
                flex justify-center md:justify-between items-center px-4' >
                    <h1 className='text-gray-400 text-sm hidden md:inline' >Quantity</h1>

                    <div className='flex text-gray-400 items-center gap-2' >
                        <MdOutlineKeyboardArrowLeft className='text-xl cursor-pointer'
                            onClick={()=> {productQuantity > 0 && setProductQuantity((prev)=> prev -1)}} />

                        <h1>{productQuantity}</h1>

                        <MdOutlineKeyboardArrowRight className='text-xl cursor-pointer'
                            onClick={()=> {setProductQuantity((prev)=> prev +1)}} />
                    </div>
                </div>

                <h1 className='w-1/12 text-gray-400 text-sm font-bold' >$</h1>

            </div>

            <hr />

        </div>))}
        </div>
    </>
  )
}
