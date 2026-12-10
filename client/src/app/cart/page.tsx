import Image from 'next/image'
import React from 'react'
import ShoppingCart from '../(components)/addToCard/page/ShoppingCart'
import CartTotal from '../(components)/addToCard/page/CartTotal'
import PagesLayout from '../(components)/layouts/PagesLayout'

export default function Page() {
  return (
    <PagesLayout>
    <main>
        <div className='h-72 w-full bg-gray-100 flex justify-center items-center' >
            <h1 className='text-black text-4xl font-bold' >Shipping Cart</h1>
        </div>

        <div className='grid grid-flow-co grid-cols-1 xl:grid-cols-3 gap-5
            px-5 sm:px-20 xl:px-24 py-20' >
          <div className='xl:col-span-2' >
            <ShoppingCart />
          </div>

          <div className='xl:col-span-1 flex flex-col gap-5
            bg-gray-50 px-3 sm:px-10 py-10' >
            <CartTotal />
          </div>
        </div>
    </main>
    </PagesLayout>
  )
}
