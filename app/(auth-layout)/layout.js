'use client'
import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { permanentRedirect } from 'next/navigation'
import MyImage from '@/shared/ui/myImage'
import Logo from '@/assets/images/spongein-logo.png'
import { authUtils } from '@/shared/lib/authToken'
import allRoutes from '@/shared/lib/allRoutes'
import { PageLoader } from '@/shared/ui/loaders'

function Layout({ children }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const isIn = !!authUtils.getToken()
    if (isIn) {
      permanentRedirect(allRoutes?.home)
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return <PageLoader />
  }

  return (
    <div className='bg-neutral-0 min-h-dvh p-10 mxs:p-5 flex-col flex items-center justify-center'>
      <div className='max-w-[648px] mx-auto flex-shrink-0 w-full'>
        <MyImage src={Logo} width={240} height={60} alt="Spongein Logo" className='w-[240px] h-[60px] mxs:w-[136px] mxs:h-[34px] flex-shrink mx-auto' />
        <div className='bg-neutral-50 p-10 mxs:px-5 mxs:p-6 rounded-3xl mt-8 mxs:mt-4'>
          {children}
        </div>
      </div>
    </div>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired
}

export default Layout
