'use client'
import Footer from '@/shared/components/footer'
import Header from '@/shared/components/header'
import PropTypes from 'prop-types'

function Layout({ children }) {
  return (
    <>
      <Header />
      <div className='min-h-screen pt-[83px] mxs:pt-[59px]'>
        {children}
      </div>
      <Footer />
    </>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired
}

export default Layout
