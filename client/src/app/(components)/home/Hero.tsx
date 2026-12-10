"use client";

import Image from 'next/image'
import React, { useEffect, useState } from 'react'

export default function Hero() {
  const slidesData = [
    {
      id: 1,
      title: 'THINK DIFFERENT.',
      description: 'Vepos is a unique & captivating theme designed specifically for all types of shops and stores.',
      src: '/images/hero/1.jpg',
    },
    {
      id: 2,
      title: 'INNOVATE TODAY.',
      description: 'Embrace the future with cutting-edge solutions tailored for modern businesses.',
      src: '/images/hero/2.jpg',
    },
    {
      id: 3,
      title: 'CREATE VISION.', 
      description: 'Transform your ideas into reality with our versatile and dynamic platform.',
      src: '/images/hero/3.jpg',
    },
  ];

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slidesData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slidesData.length]);

  const currentSlide = slidesData[currentSlideIndex];


  // handle click
  const handleSlideChange = (index: number) => {
    setCurrentSlideIndex(index)
  };

  return (
    <section className='w-full h-[100vh] flex items-start justify-center'>

      <div className='w-11/12 sm:w-10/12 h-[75vh] bg-gray-100 flex gap- md:gap-20 justify-center
       md:items-end items-center
       lg:px-14 xl:px-20 relative flex-col-reverse md:flex-row'>

        <div className='flex flex-col pl-3 sm:pl-10 lg:pl-0 gap-5 w-full md:w-1/3 pb-16'>
          <h1 className='text-black text-xl lg:text-2xl xl:text-3xl tracking-wider font-bold'>{currentSlide.title}</h1>
          <p className='text-xs sm:text-sm text-gray-400 sm:w-[350px]'>{currentSlide.description}</p>
        </div>

        <div className='w-full md:w-2/3 h-full flex justify-center items-center '>
          <Image width={300} height={300} alt='Image' src={currentSlide.src} className='w-3/5 sm:w-4/6 md:w-10/12 xl:w-5/6' />
        </div>

        {/* change slide buttons large screen */}
        <div className='absolute top-1/4 -left-14 hidden md:block' >
          {/* 1 */}
          <button className={`flex items-center space-x-4 `}
                  onClick={()=> handleSlideChange(0)} >
            <h1 className={`${currentSlideIndex != 0 ? 'text-gray-400' : 'text-black'} hover:text-black `}>01</h1>
            <div className={`w-24 border-t-2  ${currentSlideIndex != 0 ? 'border-gray-400 -z-10' : 'border-black'} `}></div>
          </button>

          {/* 2 */}
          <button className={`flex items-center space-x-4 `}
                  onClick={()=> handleSlideChange(1)} >
            <h1 className={`${currentSlideIndex != 1 ? 'text-gray-400' : 'text-black'} hover:text-black`}>02</h1>
            <div className={`w-24 border-t-2 border-black ${currentSlideIndex != 1 ? 'border-gray-400 -z-10' : 'border-black'}`}></div>
          </button>

          {/* 3 */}
          <button className={`flex items-center space-x-4 `}  
                  onClick={()=> handleSlideChange(2)} >
            <h1 className={`${currentSlideIndex != 2 ? 'text-gray-400' : 'text-black'} hover:text-black`}>03</h1>
            <div className={`w-24 border-t-2 border-black ${currentSlideIndex != 2 ? 'border-gray-400 -z-10' : 'border-black'}`}></div>
          </button>
          
        </div>

        {/* change slide buttons mobile */}
        <div className='absolute bottom-3 md:hidden
              flex gap-5'>
          {/* 1 */}
          <button className={`bg-black rounded-full w-4 h-4
                ${currentSlideIndex == 0 && 'ring-4 ring-gray-400'}`}
                  onClick={() => handleSlideChange(0)} ></button>
          {/* 2 */}
          <button className={`bg-black rounded-full w-4 h-4
                ${currentSlideIndex == 1 && 'ring-4 ring-gray-400'}`}
                  onClick={() => handleSlideChange(1)} ></button>
          {/* 3 */}
          <button className={`bg-black rounded-full w-4 h-4
                ${currentSlideIndex == 2 && 'ring-4 ring-gray-400'}`}
                  onClick={() => handleSlideChange(2)} ></button>

        </div>
      </div>
    </section>
  );
}
