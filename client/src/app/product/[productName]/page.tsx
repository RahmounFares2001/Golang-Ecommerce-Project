"use client";

import React from 'react'
import { useRouter } from 'next/navigation';

// components
import ProductMain from '@/app/(components)/product/ProductMain'
import { ProductInterface, productsData } from '@/app/(components)/home/productsData';
import ProductDescription from '@/app/(components)/product/ProductDescription';
import RelatedProducts from '@/app/(components)/product/RelatedProducts';
import PagesLayout from '@/app/(components)/layouts/PagesLayout';

export default function Page(params: any) {
  
  // get product path
  const productPath = params.params.productName;
  const currentProduct : ProductInterface | undefined = productsData.find(product => product.path == productPath);


  return (
    <PagesLayout>
      <main className='' >
        <ProductMain currentProduct={currentProduct} />
        <ProductDescription />
        <RelatedProducts />
      </main>
    </PagesLayout>
  )
}
