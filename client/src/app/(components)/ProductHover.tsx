import React from 'react'

// icons 
// empty heart
import { FaRegHeart } from "react-icons/fa";
// loved
import { FaHeart } from "react-icons/fa";

export default function ProductHover(productId: any) {
  return (
    <div className='w-32 h-6 flex absolute bottom-0' >
        <button className='w-4/5 bg-black text-gray-300 text-xs' >QUICK LOOK</button>
        <button className='w-1/5 bg-gray-600 flex justify-center items-center' >
            <FaHeart className='text-white text-xs' />
        </button>
    </div>
  )
}
