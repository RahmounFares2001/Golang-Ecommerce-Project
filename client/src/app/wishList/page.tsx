"use client";

import React, { useState } from 'react'

// 
import { productsData } from '../(components)/home/productsData';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import ProductHover from '../(components)/ProductHover';

// icons
import { MdDelete } from "react-icons/md";
import PagesLayout from '../(components)/layouts/PagesLayout';


export default function Page() {
    const wishList = productsData.slice(0,4);

    // handle clicked product
    const router = useRouter();
    const handleClickedProduct = async (productPath: string) => {
       router.push(`/product/${productPath}`);
    };

    // hovered product
    const [hoveredProductId, setHoveredProductId] = useState<number | null>(null);

  return (
    <PagesLayout>
    <main>
        <div className='h-72 w-full bg-red-200 flex justify-center items-center' >
            <h1 className='text-black text-4xl font-bold' >Your wishlist</h1>
        </div>

        <div className='py-20 px-5 sm:px-20 xl:px-24 flex flex-col gap-10' >
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
            gap-10 justify-center items-center pb-40' >
                {wishList.map((product) => (
                <div className='flex flex-col gap-5 h-80' key={product.id}
                        onMouseEnter={()=> {setHoveredProductId(product.id)}}
                        onMouseLeave={()=> {setHoveredProductId(null)}}
                        >
                    <div className='h-64 flex justify-center items-center relative' 
                        onClick={()=> {handleClickedProduct(product.path)}} >
                        <Image width={300} height={300} alt='Product'
                            src={product.src}
                            className='w-full h-full cursor-pointer' />

                        {/* delete large screen */}
                        {hoveredProductId == product.id &&
                            <div className='hidden lg:inline-block absolute top-1 right-1 bg-white px-1 py-1
                                    hover:bg-black group cursor-pointer rounded-md' >
                                <MdDelete className=' text-2xl 
                                    text-black group-hover:text-white'  /> 
                            </div> }
                        {/* delete mobile */}
                        <div className='lg:hidden absolute top-1 right-1 bg-white px-1 py-1
                                hover:bg-black group cursor-pointer rounded-md' >
                            <MdDelete className=' text-2xl 
                                text-black group-hover:text-white'  /> 
                        </div>
                            
                        {/* hover + handle loved and quick view */}
                        {hoveredProductId == product.id && <ProductHover productId={product.id} /> }
                        
                    </div>

                    <div className='flex flex-col justify-center items-center gap-2' >
                        <h1 className='cursor-pointer' 
                            onClick={()=> {handleClickedProduct(product.path)}}>{product.name}</h1>
                        {hoveredProductId == product.id ?
                        <h1 className='text-xs text-gray-500 h-5 cursor-pointer' >ADD TO CARD</h1> :
                        <h1 className='text-gray-400 text-sm cursor-pointer h-5' >${product.price}</h1>
                        }

                    </div>
                </div> ))}
            </div>
        </div>
    </main>
    </PagesLayout>
  )
}
