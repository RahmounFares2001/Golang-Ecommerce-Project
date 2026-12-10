import { RootState } from '@/app/globalRedux/store'
import Image from 'next/image';
import React from 'react'

// redux
import { useSelector } from 'react-redux'

// icons
import { FaStar } from "react-icons/fa";


export default function ProductDescription() {
  // get current btn
  const currentButton = useSelector((state: RootState) => state.product.descriptionButton);

  return (
    <div className='px-5 sm:px-20 xl:px-24 flex flex-col gap-4 py16 py-24 sm:items-start items-center' >

      {/* description */}
      {currentButton == 'description' ?
        <>
        <h1 className='text-xl' >Description</h1>
        <p className='ext-sm text-gray-400' >Lorem ipsum dolor sit amet, consectetur adipiscing elit. In ut ullamcorper leo, eget euismod orci. Cum sociis natoque penatibus et magnis dis parturient montes nascetur ridiculus mus. Vestibulum ultricies aliquam convallis. Maecenas ut tellus mi. Proin tincidunt, lectus eu volutpat mattis, ante metus lacinia tellus, vitae condimentum nulla enim bibendum nibh. Praesent turpis risus, interdum nec venenatis id, pretium sit amet purus. Interdum et malesuada fames.</p> 
        </> 

        // additional info
          : currentButton == 'additional' ?
        <>
        <h1 className='text-xl' >Additional information</h1>
        <table className='w-72 text-gray-400' >
          <tr>
            <td>Weight</td>
            <td>2 kg</td>
          </tr>
          <tr>
            <td>Dimensions</td>
            <td>210 × 10 × 15 cm</td>
          </tr>
          <tr>
            <td>Weight</td>
            <td>Color</td>
          </tr>
          <tr>
            <td>Material</td>
            <td>Chrome</td>
          </tr>
        </table>
        </> 
          : currentButton == 'reviews' && 
          <>
          <h1 className='text-xl tracking-widest font-bold pb-5 ' >1 review for Classic Clock</h1>
          <div className='flex gap-5' >
            <Image width={200} height={200} alt='image'
                src='/images/reviews/photo.jpg'
                className='w-20 h-20 cursor-pointer rounded-full' />
            <div className='flex justify-center items-start flex-col gap-2' >
              <div className='flex gap-1' >
                  {[1,2,3,4,5].map((star, index) => (
                      <FaStar className='text-yellow-500 cursor-pointer'
                              key={index} />
                  ) )}
              </div>
              <h1 className='text-gray-500 text-sm  font-bold cursor-pointer' >Rahmoun Fares 
                  <span className='text-gray-400 font-normal' > - 08/07/2024</span> </h1>
              <h1 className='text-gray-400' >Super!</h1>
            </div>
          </div>
        </>
      }
      
    

    </div>
  )
}