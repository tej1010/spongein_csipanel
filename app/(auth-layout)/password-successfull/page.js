import IconBackHome from '@/shared/icon/backHome'
import IconSucess from '@/shared/icon/sucess'
import Button from '@/shared/ui/button'
import React from 'react'

function Page() {
  return (
    <>
      <div className='text-center'>
        <div className='w-16 h-16 bg-[#22C55E] text-white p-3 rounded-full mx-auto mb-8 mxs:mb-5'>
          <IconSucess />
        </div>
        <h1 className='text-2xl mxs:text-lg font-bold text-[#F1F5F9]'>Password Reset Successful!</h1>
        <p className='text-lg mxs:text-sm text-neutral-700 mt-2 mxs:mt-1'>Your password has been updated. You can now log in with your new credentials.</p>
      </div>
      <Button size='md' className='w-full mt-8 mxs:mt-5'><span className='w-4 h-4'><IconBackHome /></span> Go to Login</Button>
    </>
  )
}

export default Page
