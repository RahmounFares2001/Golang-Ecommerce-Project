import React from 'react'
import HomeFilter from './HomeFilter'
import HomeProducts from './HomeProducts'

export default function ProductsSection() {
  return (
    <section className='flex flex-col px-14 sm:px-10 md:px-16 xl:px-24 gap-7' >
      <HomeFilter />

      <HomeProducts />
    </section>
  )
}
