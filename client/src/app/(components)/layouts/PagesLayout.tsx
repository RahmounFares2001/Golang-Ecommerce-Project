import React from 'react'

// components
import HeaderLayout from './HeaderLayout'
import FooterLayout from './FooterLayout'

interface PagesLayoutProps {
    children: React.ReactNode,
}
export default function PagesLayout({children}: PagesLayoutProps) {
  return (
    <>
        <HeaderLayout />
            {children}
        <FooterLayout />
    </>
  )
}
