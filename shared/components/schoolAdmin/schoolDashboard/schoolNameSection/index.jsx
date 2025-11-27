import { useAuth } from '@/shared/context/auth-context'
import IconSchool from '@/shared/icon/school'
import { formatDate } from '@/shared/utils'
import React from 'react'

function SchoolNameSection() {
  const { userData } = useAuth()
  return (
    <div className='p-6 mxs:p-4 bg-neutral-100 rounded-xl mt-6 flex items-center mxs:flex-col mxs:text-center gap-4'>
      <span className='bg-neutral-200 w-[104px] h-[104px] mxs:w-20 mxs:h-20 mxs:p-5 flex-shrink-0 rounded-xl border border-dashed border-neutral-500 text-neutral-600 p-8 flex items-center justify-center'>
        <IconSchool />
      </span>
      <div>
        <p className='text-2xl mxs:text-lg text-white font-medium capitalize'>{userData?.sSchool}</p>
        <p className='mt-4 mxs:mt-1.5 text-sm mxs:text-xs text-neutral-800'>Renews {formatDate(userData?.iSubscriptionId?.dTrialEndDate)}</p>
      </div>
    </div>
  )
}

export default SchoolNameSection
