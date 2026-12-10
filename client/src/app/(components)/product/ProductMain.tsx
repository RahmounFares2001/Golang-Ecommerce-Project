"use client";

import Image from 'next/image';
import React, { useState } from 'react'
import ProductStars from './ProductStars';

// icons 
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FaHeart } from "react-icons/fa";

// redux
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/globalRedux/store';
import { setDescriptionButton } from '@/app/globalRedux/features/product/productSlice';
import { decrement, increment } from '@/app/globalRedux/features/counter/counterSlice';


export default function ProductMain(currentProduct: any) {
  const product = currentProduct.currentProduct;

  // handle image click
  const [currentImage, setCurrentImage] = useState(product.src);


  const dispatch = useDispatch();
  // get current desctiption button
  const currentButton = useSelector((state: RootState) => state.product.descriptionButton);


  // handle product quantity
  const productQuantity = useSelector((state: RootState) => state.counter.productQuantity);

  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 w-full h-max pt-16 sm:pt-10
          gap-32 sm:gap-20 lg:gap-0 
          bg-gray-100/50 px-5 sm:px-20 xl:px-24 border-b border-gray-200' >

      {/* product image */}
      <div className='flex flex-row-reverse h-96 sm:h-auto' >
        <Image width={500} height={500} alt='image'
              src={currentImage}
              className='w-4/5 h-4/5 cursor-pointer' />
              
          <div className='flex flex-col gap-5 w-1/5 pr-5' >
          <Image width={500} height={500} alt='image'
              src={product.src}
              className='cursor-pointer w-24 h-24'
              onClick={()=> {setCurrentImage(product.src)}} />

            <Image width={500} height={500} alt='image'
                src={product.image2}
                className='cursor-pointer w-24 h-24'
                onClick={()=> {setCurrentImage(product.image2)}} />

            <Image width={500} height={500} alt='image'
              src={product.image3}
              className='cursor-pointer w-24 h-24'
              onClick={()=> {setCurrentImage(product.image3)}} />

            <Image width={500} height={500} alt='image'
              src={product.image4}
              className='cursor-pointer w-24 h-24'
              onClick={()=> {setCurrentImage(product.image4)}} />

            <Image width={500} height={500} alt='image'
              src={product.image5}
              className='cursor-pointer w-24 h-24'
              onClick={()=> {setCurrentImage(product.image5)}} />
          </div>
      </div>


      {/* right side  */}
      <div className='flex flex-col lg:pl-16 xl:pl-32
            gap-16 ' >
        <div className='flex flex-col gap-1' >
          <h1 className='text-black text-3xl tracking-widest' >{product.name}</h1>
          <h1 className='text-black text-2xl tracking-widest'>${product.price}</h1>
        </div>

        {/* stars */}
        <div className='flex flex-col gap-5' >
          <ProductStars />

          <p className='text-sm' >Lorem ipsum dolor sit amet, consectetur adipiscing elit. In ut ullamcorper leo, eget euismod orci. Cum sociis natoque penatibus et magnis dis parturient montes nascetur ridiculus mus. Vestibulum ultricies aliquam convallis. </p>

        </div>

        {/* add to card and quantity */}
        <div className='flex w-full h-14'>
          <div className='w-1/2 h-full bg-white border border-gray-200
              flex justify-between items-center px-4' >
            <h1 className='text-gray-400 text-sm' >Quantity</h1>

            <div className='flex text-gray-400 items-center gap-2' >
              <MdOutlineKeyboardArrowLeft className='text-xl cursor-pointer'
                  onClick={()=> {productQuantity > 0 && dispatch(decrement('productQuantity'))}} />
              <h1>{productQuantity}</h1>
              <MdOutlineKeyboardArrowRight className='text-xl cursor-pointer'
                  onClick={()=> {dispatch(increment('productQuantity'))}} />
            </div>
          </div>

          <button className={`w-1/2 h-full text-sm ${productQuantity == 0 ? 'bg-gray-600' : 'bg-black' }  text-white`}
                  disabled={productQuantity == 0 ? true : false} >ADD TO CARD</button>

        </div>

        {/* add to wish : loved */}
        <button className='font-bold flex items-center gap-3 text-sm' >
          <FaHeart />
          <h1>Add to wishlist</h1>
        </button>

        <div className='flex flex-col gap-1' >
          <h1 className='text-sm' >SKU: <span className='text-gray-400' >032</span></h1>
          <h1 className='text-sm' >Categories: <span className='text-gray-400 cursor-pointer' >Concept, Hardwoods</span></h1>
          <h1 className='text-sm' >Tags: <span className='text-gray-400 cursor-pointer' >Decoration, Modern</span></h1>
        </div>
            
    </div>

    <div className='flex w-full h-full justify-center sm:justify-start items-start sm:mt-32 ' >
          <div className='text-sm flex flex-col sm:flex-row' >
            <button className={` px-10 py-4 ${currentButton == 'description' ?
                   'bg-black text-white' : 'border border-gray-200' } text-xs`}
                onClick={()=> {dispatch(setDescriptionButton('description'))}} >DESCRIPTION</button>

            <button className={` px-10 py-4 ${currentButton == 'additional' ?
                   'bg-black text-white' : 'border border-gray-200' } text-xs`}
                onClick={()=> {dispatch(setDescriptionButton('additional'))}}>Additional information</button>

            <button className={` px-10 py-4 ${currentButton == 'reviews' ?
                   'bg-black text-white' : 'border border-gray-200' } text-xs`} 
                    onClick={()=> {dispatch(setDescriptionButton('reviews'))}}>Reviews (1)</button>

          </div>
    </div>
        
    </div>
  )
}