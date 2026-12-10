import React from 'react'

export default function Page(params: any) {
    // get product path
  const productId = params.params.id;
  
  return (
    <div className='text-4xl' >{productId}</div>
  )
}
