import React from 'react'

// components
import CheckoutLogin from '../(components)/checkout/CheckoutLogin'
import Coupon from '../(components)/checkout/Coupon'
import Billing from '../(components)/checkout/Billing'
import Order from '../(components)/checkout/Order'
import VisaCheckout from '../(components)/checkout/VisaCheckout'
import PagesLayout from '../(components)/layouts/PagesLayout'

export default function Page() {
  return (
    <PagesLayout>
    <main>
        <div className='h-72 w-full bg-red-100 flex justify-center items-center' >
            <h1 className='text-black text-4xl font-bold' >Checkout</h1>
        </div>

        <div className='px-5 sm:px-20 xl:px-24 py-20 flex flex-col gap-10' >
            <CheckoutLogin />

            <Coupon />

            <div className='flex gap-5 flex-col justify-center items-center pt-14 mt-10 md:border-t md:border-l md:border-r' >
               <Billing />
               <Order />

            </div>

        </div>
    </main>
    </PagesLayout>
  )
}
