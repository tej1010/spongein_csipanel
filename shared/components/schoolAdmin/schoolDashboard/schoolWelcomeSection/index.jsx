"use client"
import useModal from '@/shared/components/modalProvider/useModal'
import AddChildModal from '@/shared/components/parent/parentDashboard/addChildModal'
import IconPlus from '@/shared/icon/plus'
import IconUpload from '@/shared/icon/upload'
import Button from '@/shared/ui/button'
import React from 'react'
import PropTypes from 'prop-types'
import { useAuth } from '@/shared/context/auth-context'

function WelcomeSectionSchool({ hasStudents }) {
  const { openModal } = useModal()
  const { userData } = useAuth()
  function handleAddChild() {
    openModal(AddChildModal)
  }

  return (
        <>
            <div className='flex items-center mxs:flex-col mxs:items-start gap-3'>
                <div className='flex-grow'>
                    <h1 className='text-[28px]/[36px] mxs:text-base font-bold text-[#F3F4F6] capitalize'>Welcome back, {userData?.sName}!</h1>
                    <p className='text-base mxs:text-xs mt-1 mxs:mt-0.5'>Here&apos;s what&apos;s happening with your children today</p>
                </div>
                {
                  hasStudents ? (
                    <div className='flex items-center mxs:flex-col mxs:items-start gap-4 mxs:w-full'>
                      <Button href='/bulk-student-upload' variant='red-light-outline-btn' className='!px-4 !py-[7px] mxs:w-full'><span className='w-6 h-6'><IconUpload /></span>Bulk Upload</Button>
                      <Button onClick={handleAddChild} className='!px-4 !py-2 mxs:w-full'><span className='w-6 h-6'><IconPlus /></span>Add Student</Button>
                    </div>
                  ) : null
                }
            </div>
        </>
  )
}

WelcomeSectionSchool.propTypes = {
  hasStudents: PropTypes.bool
}
export default WelcomeSectionSchool
