import React from 'react'
import IconLogout from '@/shared/icon/logout'
import Button from '@/shared/ui/button'

function LogoutModal() {
  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    window.location.reload()
    window.location.href = '/login'
  }
  return (
    <div className='text-center'>
      <div className='w-16 h-16 bg-[#DC2626] text-white rounded-full flex items-center justify-center mx-auto p-5'>
        <IconLogout />
      </div>
      <h6 className='mt-8 mxs:mt-5 text-neutral-950 text-2xl mxs:text-lg font-bold'>Log Out</h6>
      <p className='text-sm mxs:text-xs text-neutral-950 mt-8 mxs:mt-4'>Are you sure you want to log out of your account?</p>
      <Button onClick={handleLogout} className='w-full mt-8 mxs:mt-4'>Log Out</Button>
    </div>
  )
}

export default LogoutModal
