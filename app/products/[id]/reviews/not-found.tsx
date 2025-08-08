'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const NotFound = () => {
  const pathname = usePathname();
  const productId = pathname.split('/')[2];
  const reviewId = pathname.split('/')[4];
  return (
    <div>
        <h1>Review {reviewId} not found for product {productId}</h1>
        <Link href={'/'}>Go Home</Link>
    </div>
  )
}

export default NotFound