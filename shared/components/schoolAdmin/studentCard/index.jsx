import React from 'react'
import PropTypes from 'prop-types'
import MyImage from '@/shared/ui/myImage'
import Button from '@/shared/ui/button'
import IconOutlineClock from '@/shared/icon/outlineClock'
import { getImageUrl, getTimeAgo, convertWatchTimeToHours } from '@/shared/utils'
import NoProfile from '@/assets/images/no-profile.svg'
import Link from 'next/link'

function StudentCard({ student }) {
  const name = student?.sName || '—'
  const gradeName = student?.iGradeId?.sName || '—'
  const age = student?.oUserDetails?.nAge ?? '—'
  const avatar = getImageUrl(student?.sImage) || NoProfile
  const activeCourses = Array.isArray(student?.activeSubjects) ? student?.activeSubjects?.length : 0
  const studyTime = convertWatchTimeToHours(student?.nTotalWatchTime || 0)
  const badgesEarned = Array.isArray(student?.completedSubjects) ? student?.completedSubjects?.length : 0
  const lastSeen = student?.dLastSeen ? getTimeAgo(student.dLastSeen) : '—'

  return (
         <div className='p-6 mxs:p-4 bg-neutral-50 rounded-xl capitalize'>
            <div className='flex items-start justify-between gap-3'>
                <div className='flex items-center gap-3'>
                    <MyImage src={avatar} width={48} height={48} className='w-12 h-12 mxs:w-10 mxs:h-10 rounded-full object-cover flex-shrink-0' alt='StudentAvatar'/>
                    <div>
                        <p className='text-base mxs:text-sm font-medium text-white'>{name}</p>
                        <div className='flex items-center gap-2 mt-1'>
                            <span className='text-sm mxs:text-xs text-neutral-600'>{gradeName}</span>
                            <span className='w-0.5 h-0.5 rounded-full bg-neutral-600 block flex-shrink-0' />
                            <span className='text-sm mxs:text-xs text-neutral-600'>Age {age}</span>
                        </div>
                    </div>
                </div>
                <Link href={`/child-detail/${student?._id}?eRole=teacher`}>
                <Button variant='red-light-outline-btn' className='!text-xs !py-2 !px-3'>View Details</Button>
                </Link>
            </div>
            <div className='grid grid-cols-3 gap-5 mxs:gap-3 mt-5'>
                <div>
                    <p className='text-base mxs:text-sm font-medium text-neutral-900'>{activeCourses}</p>
                    <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Active Courses</p>
                </div>
                <div>
                    <p className='text-base mxs:text-sm font-medium text-neutral-900'>{studyTime}</p>
                    <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Study Time</p>
                </div>
                <div>
                    <p className='text-base mxs:text-sm font-medium text-neutral-900'>{badgesEarned}</p>
                    <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Badges Earned</p>
                </div>
            </div>
            <div className='mt-5 text-xs text-neutral-900 flex items-center gap-2'>
                <span className='w-4 h-4'><IconOutlineClock /></span>
                Last login: {lastSeen}
            </div>
         </div>
  )
}

StudentCard.propTypes = {
  student: PropTypes.object
}

export default StudentCard
