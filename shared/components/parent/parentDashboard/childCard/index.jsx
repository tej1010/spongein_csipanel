import React from 'react'
import Link from 'next/link'
import MyImage from '@/shared/ui/myImage'
import NoProfile from '@/assets/images/no-profile.svg'
import IconTrend from '@/shared/icon/trend'
import IconAchievement from '@/shared/icon/achievement'
import IconMedal from '@/shared/icon/medal'
import PropTypes from 'prop-types'
import { getImageUrl } from '@/shared/utils'
import { SUBSCRIPTION_TYPE_LABELS } from '@/shared/constant'

function ChildCard({ childData }) {
  const subscriptionType = SUBSCRIPTION_TYPE_LABELS[childData?.iSubscriptionId?.eType] || 'Freemium'

  return (
        <div className='p-6 mxs:p-4 bg-neutral-50 rounded-xl mxs:min-w-[320px] mxs:max-w-[320px] hover:bg-neutral-100 transition-colors cursor-pointer'>
            <Link href={`/child-detail/${childData?._id}`} className='relative h-full'>
                <div className='flex items-center gap-3 justify-between'>
                    <div className='flex items-center gap-3'>
                        <MyImage
                            className='w-12 h-12 object-cover rounded-full flex-shrink-0'
                            src={getImageUrl(childData.sImage) || NoProfile}
                            alt={childData?.sName}
                            width={48}
                            height={48}
                        />
                        <div>
                            <h4 className='text-base mxs:text-sm font-medium capitalize'>
                                {childData?.sName}
                                <span className='text-xs font-medium text-neutral-950 px-2 py-0.5 bg-neutral-200 rounded-[20px] ml-2'>
                                    {subscriptionType}
                                </span>
                            </h4>
                            <div className='flex items-center gap-1.5 text-sm mxs:text-xs text-neutral-600 mt-1 capitalize'>
                                <p>{childData?.iGradeId?.sName || 'Grade not found'}</p>
                                <span className='w-0.5 h-0.5 bg-neutral-600 rounded-full'></span>
                                <p>Age {childData?.oUserDetails?.nAge}</p>
                            </div>
                        </div>
                    </div>
                    <div className='py-1.5 px-2 bg-yellow/20 flex items-center gap-2 text-yellow rounded-xl text-sm mxs:text-xs'>
                        <span className='w-4 h-4'><IconTrend /></span>
                        {childData?.oStreak?.nCurrent}
                    </div>
                </div>
                <div className='mt-[22px] mxs:mt-4'>
                    <div className='flex items-center justify-between gap-2'>
                        <p className='text-sm mxs:text-xs text-neutral-800'>Active Courses</p>
                        <span className='text-base mxs:text-sm text-white font-medium'>{childData?.activeSubjects?.length || 0}</span>
                    </div>
                    <div className='flex gap-2 mt-2 flex-wrap min-h-[28px]'>
                        {childData?.activeSubjects?.[0] && (
                            <span className='text-xs mxs:text-[10px]/[14px] text-sky bg-sky/20 px-2 py-1.5 rounded'>{childData.activeSubjects[0]?.sName}</span>
                        )}
                        {childData?.activeSubjects?.[1] && (
                            <span className='text-xs mxs:text-[10px]/[14px] text-yellow bg-yellow/20 px-2 py-1.5 rounded'>{childData.activeSubjects[1]?.sName}</span>
                        )}
                        {childData?.activeSubjects?.length > 2 && (
                            <span className='text-xs mxs:text-[10px]/[14px] text-purple bg-purple/20 px-2 py-1.5 rounded'>
                                +{childData?.activeSubjects?.length - 2}
                            </span>
                        )}
                    </div>
                </div>
                <div className='mt-5 flex items-center gap-2'>
                    <span className='w-8 h-8 mxs:w-6 mxs:h-6 block'><IconAchievement /></span>
                    <span className='w-8 h-8 mxs:w-6 mxs:h-6 block'><IconMedal /></span>
                </div>
            </Link>
        </div>
  )
}

export default ChildCard

ChildCard.propTypes = {
  childData: PropTypes.object,
  gradesData: PropTypes.object
}
