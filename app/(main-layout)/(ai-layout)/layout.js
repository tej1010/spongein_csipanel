'use client'
import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { authUtils } from '@/shared/lib/authToken'
import allRoutes from '@/shared/lib/allRoutes'
import { PageLoader } from '@/shared/ui/loaders'

function Layout({ children }) {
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
  children: PropTypes.node
}

export default Layout
