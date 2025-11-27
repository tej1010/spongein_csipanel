import React from 'react'
import MainLayout from '@/app/(main-layout)/layout'
import Button from '@/shared/ui/button'
import MyImage from '@/shared/ui/myImage'
import Error from '@/assets/images/error.svg'

const NotFoundPage = () => {
  return (
    <MainLayout>
      <div className='py-28 mxs:py-14 min-h-screen'>
        <div className='container'>
          <div className='text-center max-w-[451px] mx-auto'>
            <MyImage src={Error} className='mx-auto' alt='error' />
            <p className='mt-10 mxs:mt-5 text-[36px]/[44px] mxs:text-xl text-neutral-950 font-bold'>404 – Page Not Found</p>
            <p className='mt-3 text-xl mxs:text-base text-neutral-600'>Oops! This page doesn’t exist.</p>
            <div className='mt-8 block'>
              <Button href='/' className='!rounded-full mx-auto w-fit'>Back To Home</Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default NotFoundPage
