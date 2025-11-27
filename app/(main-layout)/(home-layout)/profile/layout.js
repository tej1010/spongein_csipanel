'use client'
import React, { useEffect, useState } from 'react'
import propTypes from 'prop-types'
import allRoutes from '@/shared/lib/allRoutes'
import { authUtils } from '@/shared/lib/authToken'
import { PageLoader } from '@/shared/ui/loaders'

export default function Layout({ children }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const isIn = !!authUtils.getToken()
    if (!isIn) {
      window.location.href = allRoutes?.login
    } else {
      setIsLoading(false)
    }
  }, [])

  if (isLoading) {
    return <PageLoader />
  }

  return (
    <>
      {children}
    </>
  )
}

Layout.propTypes = {
  children: propTypes.node.isRequired
}
