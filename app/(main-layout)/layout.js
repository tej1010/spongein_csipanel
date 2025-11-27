'use client'
import PropTypes from 'prop-types'
import { AuthProvider } from '@/shared/context/auth-context'
import TabBar from '@/shared/components/TabeBar'

function Layout({ children }) {
  return (
    <AuthProvider>
      {children}
      <TabBar />
    </AuthProvider>
  )
}
Layout.propTypes = {
  children: PropTypes.node.isRequired
}

export default Layout
