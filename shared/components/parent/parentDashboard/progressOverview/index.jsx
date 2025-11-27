'use client'
import React, { useState } from 'react'
import PropTypes from 'prop-types'
import MyImage from '@/shared/ui/myImage'
import English from '@/assets/images/english.jpg'
import IconStar from '@/shared/icon/star'
import IconAchievement from '@/shared/icon/achievement'
import IconMedal from '@/shared/icon/medal'
import CustomSelect from '@/shared/ui/select'
import { convertWatchTimeToHours, getImageUrl } from '@/shared/utils'
import { PERIOD_OPTIONS } from '@/shared/constant'

function ProgressOverview({ className = '', childrenData, filterValue, onFilterChange }) {
  const [activeTab, setActiveTab] = useState(0)

  const tabs = childrenData?.map((child, index) => ({
    id: index,
    name: child.sName
  })) || []

  // Get subjects data for the active child
  const getCurrentChildSubjects = () => {
    const currentChild = childrenData?.[activeTab]
    if (!currentChild?.activeSubjects) return []

    return currentChild.activeSubjects.map((subject, index) => {
      const progress = subject.nTotalVideos > 0 ? Math.round((subject.nVideosWatched / subject.nTotalVideos) * 100) : 0

      const bgColors = ['bg-purple', 'bg-yellow', 'bg-primary', 'bg-sky', 'bg-purple', 'bg-yellow', 'bg-primary']
      const bgColor = bgColors[index % bgColors.length]

      return {
        id: subject._id,
        name: subject.sName,
        progress,
        bgColor,
        image: subject.sImage || English,
        description: subject.sDescription,
        teacher: subject.sTeacher,
        totalVideos: subject.nTotalVideos,
        videosWatched: subject.nVideosWatched,
        videosCompleted: subject.nVideosCompleted,
        totalWatchTime: subject.nTotalWatchTime
      }
    })
  }

  const handleTabClick = (tabId) => {
    setActiveTab(tabId)
  }

  return (
        <div className={`p-6 mxs:px-4 bg-neutral-50 rounded-xl ${className || ''}`}>
            <div className='flex items-center justify-between mxs:flex-col mxs:items-start gap-4 mb-4'>
                <h6 className='text-xl/[30px] mxs:text-base text-white font-medium '>Progress Overview</h6>
                <CustomSelect
                    parentClass='w-[164px] mxs:w-full'
                    className='plan-select'
                    placeholder='Select Period'
                    options={PERIOD_OPTIONS}
                    value={filterValue}
                    onChange={(opt) => onFilterChange?.(opt?.value)}
                />
            </div>
            {tabs.length > 0 && (
                <div className='flex items-center mxsm:overflow-x-auto gap-2 p-4 mxs:p-2.5 bg-neutral-100 rounded-xl'>
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(tab.id)}
                            className={`text-base xxs:text-sm font-medium w-full p-2 rounded-lg transition-all capitalize ${activeTab === tab.id ? 'text-white bg-primary' : 'text-neutral-950 bg-neutral-50 hover:bg-neutral-200'}`}
                        >
                            {tab.name}
                        </button>
                    ))}
                </div>
            )}
            <div className='grid grid-cols-7 sm:grid-cols-5 xs:grid-cols-4 xxs:grid-cols-2 gap-5 mt-5 mxs:mt-4'>
                {getCurrentChildSubjects()?.map((subject) => (
                    <div key={subject.id} className=''>
                        <MyImage src={getImageUrl(subject.image)} className='w-full h-24 rounded-lg' alt={subject.name} width={1000} height={96} />
                        <div className='mt-2'>
                            <p className='text-base xxs:text-sm font-medium text-white'>{subject.name}</p>
                            {/* <p className='mt-1 text-xs text-neutral-700'>{subject.progress}% Complete</p>
                            <div className="w-full relative h-2 rounded-3xl bg-neutral-100 mt-1">
                                <div
                                    className={`absolute bottom-0 left-0 h-full rounded-full ${subject.bgColor}`}
                                    style={{ width: `${subject.progress}%` }}
                                ></div>
                            </div> */}
                        </div>
                    </div>
                ))}
            </div>
            <div className='p-6 mxs:p-4 bg-neutral-100 rounded-xl mt-6 mxs:mt-4'>
                <h6 className='text-lg text-white font-medium'>Today&apos;s Activity</h6>
                <div className='grid grid-cols-2 mxs:grid-cols-1 gap-3 mt-4'>
                    <div className='p-4 rounded-xl bg-neutral-80 text-center border border-neutral-200'>
                        <h6 className='text-xl mxs:text-base text-sky font-semibold'>{childrenData?.[activeTab]?.nTotalVideosWatched || 0}</h6>
                        <p className='text-sm mxs:text-xs mt-2 text-neutral-950'>Videos Watched</p>
                    </div>
                    <div className='p-4 rounded-xl bg-neutral-80 text-center border border-neutral-200'>
                        <h6 className='text-xl mxs:text-base text-yellow font-semibold'>{childrenData?.[activeTab]?.nTotalWatchTime ? `${convertWatchTimeToHours(childrenData[activeTab].nTotalWatchTime)} hrs` : '0 hrs'}</h6>
                        <p className='text-sm mxs:text-xs mt-2 text-neutral-950'>Study Time</p>
                    </div>
                </div>
                <div className='bg-neutral-80 p-4 rounded-lg flex items-center justify-between mt-4'>
                    <p className='text-neutral text-base mxs:text-sm'>Badges Earned</p>
                    <div className='flex items-center gap-2'>
                        <div className='w-8 h-8'>
                            <IconStar />
                        </div>
                        <div className='w-8 h-8'>
                            <IconAchievement />
                        </div>
                        <div className='w-8 h-8'>
                            <IconMedal />
                        </div>
                    </div>
                </div>
                <div className='bg-neutral-80 p-4 rounded-lg flex items-center justify-between mt-4'>
                    <p className='text-neutral text-base mxs:text-sm'>Last Login</p>
                    <p className='text-neutral-800 text-base mxs:text-sm'>
                        {childrenData?.[activeTab]?.dLastSeen ? new Date(childrenData[activeTab].dLastSeen).toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : '-'}
                    </p>
                </div>
            </div>
        </div>
  )
}

ProgressOverview.propTypes = {
  className: PropTypes.string,
  childrenData: PropTypes.array,
  filterValue: PropTypes.string,
  onFilterChange: PropTypes.func
}

export default ProgressOverview
