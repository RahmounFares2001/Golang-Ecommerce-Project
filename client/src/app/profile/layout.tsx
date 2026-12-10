'use client';

import React, { ReactNode } from 'react'
import { RootState } from '../globalRedux/store';
import { useSelector } from 'react-redux';

interface LayoutProp {
    children: ReactNode,
}
export default function Layout({children}: LayoutProp) {
    const showProfileSideBar = useSelector((state: RootState) => state.ui.showProfileSideBar);

  return (
      <main className='flex justify-center' >
          {children}
      </main>
  )
}
