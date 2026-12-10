import React from 'react'


// icons 
import { FaStar } from "react-icons/fa";


export default function ProductStars() {
  return (
    <div className='flex gap-3 items-center' >
        <div className='flex gap-1' >
            {[1,2,3,4,5].map((star, index) => (
                <FaStar className='text-yellow-500 cursor-pointer'
                        key={index}  />
            ) )}
        </div>
        <h1 className='text-xs text-gray-500 cursor-pointer' >(1 customer review)</h1>

        
    </div>
  )
}
