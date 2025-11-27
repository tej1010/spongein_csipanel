import IconSchool from '@/shared/icon/school'
import IconUpload from '@/shared/icon/upload'
import IconUserAdd from '@/shared/icon/userAdd'
import Button from '@/shared/ui/button'
import Link from 'next/link'
import React from 'react'
import AddChildModal from '@/shared/components/parent/parentDashboard/addChildModal'
import useModal from '@/shared/components/modalProvider/useModal'
import { useAuth } from '@/shared/context/auth-context'

function SchoolFirst() {
  const { openModal } = useModal()
  const { userData } = useAuth()
  function handleAddStudent() {
    openModal(AddChildModal, null, {})
  }

  return (
        <div className='p-10 mxs:p-5 bg-neutral-50 rounded-xl mt-6'>
            <div className='flex flex-col items-center gap-5 text-center justify-center'>
                <span className='bg-neutral-200 w-[104px] h-[104px] mxs:w-20 mxs:h-20 mxs:p-5 flex-shrink-0 rounded-xl border border-dashed border-neutral-500 text-neutral-600 p-8 flex items-center justify-center'>
                    <IconSchool />
                </span>
                <p className='text-2xl mxs:text-lg text-white font-medium'>{userData?.sSchool}</p>
            </div>
            <div className='mt-8 mxs:mt-4 py-10 px-8 mxs:px-3.5 mxs:py-5 bg-neutral-80 rounded-xl text-center'>
                <h6 className='text-[60px]/[100px] mxs:text-5xl text-white'>0</h6>
                <p className='mt-2 text-lg mxs:text-base text-neutral-700'>Students Enrolled</p>
                <p className='mt-1.5 text-sm mxs:text-xs text-neutral-600'>Add your first student to start tracking progress and performance</p>
                <Button onClick={handleAddStudent} className='mx-auto w-fit mt-8 mxs:mt-4'><span className='w-6 h-6 block'><IconUserAdd /></span> Add Your First Student</Button>
                <Link href='/bulk-student-upload' className='mt-4 text-sm text-primary-600 flex items-center gap-2 w-fit mx-auto'><span className='w-6 h-6 block'><IconUpload/></span> Bulk Upload Students</Link>
            </div>
        </div>
  )
}

export default SchoolFirst
