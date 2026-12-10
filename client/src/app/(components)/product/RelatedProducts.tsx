"use client";

import React, { useState } from 'react'
import { useRouter } from 'next/navigation';


// product data
import { productsData } from '../home/productsData'
import Image from 'next/image';
import ProductHover from '../ProductHover';


export default function RelatedProducts() {

  // related products
  const relatedProducts = productsData.slice(0,4);


  // handle clicked product
  const router = useRouter();
  const handleClickedProduct = async (productPath: string) => {
      router.push(`/product/${productPath}`);
  };

  // hovered product
  const [hoveredProductId, setHoveredProductId] = useState<number | null>(null);

  return (
    <section className='py-20 px-5 sm:px-20 xl:px-24 flex flex-col gap-10
                border-t border-gray-200' >
        <h1 className='text-gray-400 tracking-widest' >Related products</h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
        gap-10 justify-center items-center pb-40' >
            {relatedProducts.map((product) => (
            <div className='flex flex-col gap-5 h-80' key={product.id}
                    onMouseEnter={()=> {setHoveredProductId(product.id)}}
                    onMouseLeave={()=> {setHoveredProductId(null)}}
                    >
                <div className='h-64 flex justify-center items-center relative' 
                    onClick={()=> {handleClickedProduct(product.path)}} >
                    <Image width={300} height={300} alt='Product'
                        src={product.src}
                        className='w-full h-full cursor-pointer' />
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

    </section>
  )
}
