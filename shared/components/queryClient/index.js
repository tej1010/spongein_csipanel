'use client'
import React from 'react'
import PropTypes from 'prop-types'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { showToaster } from '../toaster/helper'

export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      onError: (error) => {
        const errorMessage = error?.response?.data?.message || error?.message || 'Something went wrong'
        showToaster({ msg: errorMessage, eType: 'e' })
      }
    },
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      select: (d) => d?.data || d,
      staleTime: 60 * 1000
    }
  }
})

function QueryProvider({ children }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

QueryProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export default QueryProvider
