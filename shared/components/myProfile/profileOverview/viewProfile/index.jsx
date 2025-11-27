import { useUserData } from '@/shared/hooks/useUserData'
import React from 'react'

function ViewProfile() {
  const { userData } = useUserData()
  const isParent = userData?.user?.eRole === 'parent'
  const isTeacher = userData?.user?.eRole === 'teacher'
  return (
        <div className='grid grid-cols-2 mxs:grid-cols-1 gap-5 mxs:gap-3.4 mt-7 mxs:mt-5'>
            <div className='px-4 py-3 bg-neutral-100 rounded-xl'>
                <p className='text-xs mxs:text-[10px]/[14px] text-neutral-800'>Full Name</p>
                <p className='text-base mxs:text-sm font-semibold text-neutral-700 mt-2'>{userData?.user?.sName}</p>
            </div>
            <div className='px-4 py-3 bg-neutral-100 rounded-xl'>
                <p className='text-xs mxs:text-[10px]/[14px] text-neutral-800'>Email Address</p>
                <p className='text-base mxs:text-sm font-semibold text-neutral-700 mt-2'>{userData?.user?.sEmail}</p>
            </div>
            <div className='px-4 py-3 bg-neutral-100 rounded-xl'>
                <p className='text-xs mxs:text-[10px]/[14px] text-neutral-800'>Phone Number</p>
                <p className='text-base mxs:text-sm font-semibold text-neutral-700 mt-2'>{userData?.user?.sPhone}</p>
            </div>
            {!isParent && !isTeacher && (
              <div className='px-4 py-3 bg-neutral-100 rounded-xl'>
                  <p className='text-xs mxs:text-[10px]/[14px] text-neutral-800'>Grade/Class</p>
                  <p className='text-base mxs:text-sm font-semibold text-neutral-700 mt-2'>{userData?.user?.iGradeId?.sName}</p>
              </div>
            )}
            {!isParent && (
              <div className={`px-4 py-3 bg-neutral-100 rounded-xl ${!isTeacher ? 'col-span-2 mxs:col-span-1' : ''}`}>
                  <p className='text-xs mxs:text-[10px]/[14px] text-neutral-800'>School Name</p>
                  <p className='text-base mxs:text-sm font-semibold text-neutral-700 mt-2'>{userData?.user?.sSchool}</p>
              </div>
            )}
        </div>
  )
}

export default ViewProfile
