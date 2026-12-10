"use client";


import Image from 'next/image';
import React, { useState } from 'react'

// icons
import { IoMdClose } from "react-icons/io";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

// redux
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from '@/app/globalRedux/features/counter/counterSlice';
import { RootState } from '@/app/globalRedux/store';
import { setUi } from '@/app/globalRedux/features/ui/uiSlice';


export default function CardSection() {

    interface ProductInterface {
        id: number;
        name: string;
        path: string;
        price: number;
        category: string;
        src: string;
    }
    
    const productsData : ProductInterface[] = [
        {
            id: 1,
            name: 'Elegant Pendant',
            path: 'elegant-pendant',
            price: 55,
            category: 'chrome',
            src: '/images/products/chrome/Elegant Pendant/1.jpg',
        },
        {
            id: 2,
            name: 'Modern Chair',
            path: 'modern-chair',
            price: 55,
            category: 'chrome',
            src: '/images/products/chrome/Modern Chair/1.jpg',
        },
        {
            id: 3,
            name: 'Variable Product',
            path: 'variable-product',
            price: 65,
            category: 'chrome',
            src: '/images/products/chrome/Variable Product/1.jpg',
        },
        {
            id: 4,
            name: 'Wall Clock',
            path: 'wall-clock',
            price: 125,
            category: 'chrome',
            src: '/images/products/chrome/Wall Clock/1.jpg',
        },
    ];

    const dispatch = useDispatch();

    // handle product quantity
    const productQuantity = useSelector((state: RootState) => state.counter.productQuantity);

    // handla close card
    const showCardSection = useSelector((state: RootState)=> state.ui.showCardSection);

    // total price
    const totalPrice = productsData.reduce((sum, product) => sum + product.price, 0);


    const [agree, setAgree] = useState(false);

  return (
    <>
    {showCardSection &&
    <>
    <div className='z-50 fixed top-0 right-0 w-11/12 sm:w-3/4 lg:w-1/2 xl:w-2/6 h-[100vh] bg-white
        py-5 px-5 md:px-10 flex flex-col gap-6 ' >
        <div className='flex flex-col gap-3 justify-center' >
            <div className='flex justify-between' >
                <h1 className='text-xl' >Shipping Card</h1>

                {/* close card */}
                <IoMdClose className='text-2xl cursor-pointer'
                        onClick={()=> {dispatch(setUi({key: 'showCardSection', value: false}))}}  />
            </div>
            <hr />
        </div>
        <h1 className='text-xs sm:text-sm' >Buy <span className='font-bold cursor-pointer' >$75.00 </span>
             more to enjoy <span className="font-bold cursor-pointer">Free Shipping</span> </h1>


        <div className='w-full h-72 overflow-y-scroll flex flex-col gap-7
                scrollbar border-l border-r border-b border-gray-200 shadow-md shadow-gray-200
                px-5 py-5' >
        {productsData.map((product, index) => (
        <div className='flex gap-4' key={index} >
            <Image width={300} height={300} alt='Image'
                src={product.src}
                className='w-24 h-28 sm:h-auto sm:w-32' />

            <div className='flex flex-col gap-2 sm:gap-4 justify-center' >
                <h1 className='text-sm font-bold'>{product.name}</h1>
                <p className='text-xs' >{product.category}</p>
                <h1 className='text-sm font-bold' >${product.price}</h1>

                {/* counter + remove */}
                <div className='flex gap-3' >
                    <div className='flex text-sm bg-gray-200 text-black items-center gap-2 w-max px-1 sm:px-2 sm:py-1 rounded-md' >
                        <MdOutlineKeyboardArrowLeft className='text-xl cursor-pointer'
                            onClick={()=> {productQuantity > 0 && dispatch(decrement('productQuantity'))}} />
                        <h1>{productQuantity}</h1>
                        <MdOutlineKeyboardArrowRight className='text-xl cursor-pointer'
                            onClick={()=> {dispatch(increment('productQuantity'))}} />
                    </div>
                    <button className='text-xs sm:text-sm text-gray-400 underline' >Remove</button>
                </div>
                
            </div>
        </div> ))}
        </div>

        {/* total */}
        <div className='flex justify-between' >
            <div className='flex flex-col gap-3' >
                <h1 className='md:text-xl font-bold' >Subtotal</h1>
                <p className='text-xs text-gray-400' >Taxes and <span className='text-black underline cursor-pointer' >shipping</span> calculated at checkout</p>
            </div>
            
            {/* total price */}
            <h1 className=' lg:text-2xl text-black font-bold' >${totalPrice} <span className='hidden md:inline' >USD</span></h1>

        </div>

        <hr />
        
        {/* Agree term & cond */}
        <div className='flex gap-1' >
              <input type="checkbox" name="" id="" checked={agree}
                    onClick={()=> {setAgree(!agree)}} />
              <h1 className='text-xs text-black cursor-pointer' 
                  onClick={()=> {setAgree(!agree)}}>
                    I agree with the <span className='underline cursor-pointer' >terms and conditions</span>
            </h1>
        </div>

        {/* view card or checkout  */}
        <div className='flex gap-3 md:gap-5' >
            <button className='w-1/2 px-5 md:px-10 py-2 text-black text-sm border border-black' >View Cart</button>

            <button className='w-1/2 px-5 md:px-10 py-2 text-white text-sm border bg-black' >Check Out</button>

        </div>
    </div>

    {/* overlay */}
    <div className='fixed top-0 right-0 z-20 w-[100vw] h-[100vh] flex justify-center items-center
          bg-black/70'
          onClick={()=> {dispatch(setUi({key: 'showCardSection', value: false}))}} >
    </div> 
    </>}
    </>
  )
}