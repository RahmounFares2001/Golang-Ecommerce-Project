'use client';

import React, { ReactNode } from 'react'
import SideBarAdmin from '../(components)/adminDashboard/SideBarAdmin';
import { useSelector } from 'react-redux';
import { RootState } from '../globalRedux/store';

interface LayoutProp {
    children: ReactNode,
}
export default function Layout({children}: LayoutProp) {

    const showSideBar = useSelector((state: RootState)=> state.ui.showAdminSideBar);

  return (
      <main className='flex justify-center relative' >
          {showSideBar && <SideBarAdmin />}
          <div className={`${showSideBar ? 'w-9/12' : 'w-full'}`} >          
            {children}   
          </div>
      </main>
  )
}