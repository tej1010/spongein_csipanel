'use client'
import PropTypes from 'prop-types'
import { createContext, useContext, useState, useEffect } from 'react'
import { authUtils } from '@/shared/lib/authToken'
import { useRouter } from 'next/navigation'
import allRoutes from '../lib/allRoutes'
import { useUserData } from '@/shared/hooks/useUserData'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userRole, setUserRole] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Use the useUserData hook to get user data
  const { userData, isPending: isUserDataLoading } = useUserData()

  useEffect(() => {
    const initializeAuth = () => {
      const token = authUtils.getToken()
      if (token) {
        setIsAuthenticated(true)
      } else {
        setIsAuthenticated(false)
        setUserRole(null)
      }
    }

    initializeAuth()
  }, [])

  // Update user role and data when userData changes
  useEffect(() => {
    if (userData?.user) {
      const user = userData.user
      setUserRole(user.eRole)
    } else if (!isAuthenticated) {
      setUserRole(null)
    }
  }, [userData, isAuthenticated])

  // Update loading state based on authentication and user data loading
  useEffect(() => {
    if (isAuthenticated) {
      setIsLoading(isUserDataLoading)
    } else {
      setIsLoading(false)
    }
  }, [isAuthenticated, isUserDataLoading])

  const handleCommonRedirect = () => {
    if (!isAuthenticated) {
      router.push(allRoutes?.login)
    }
  }

  const logout = () => {
    authUtils.removeToken()
    setIsAuthenticated(false)
    setUserRole(null)
    router.push(allRoutes?.login)
  }

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      userRole,
      userData: userData?.user || null,
      isLoading,
      handleCommonRedirect,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
}
