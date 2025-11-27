"use client"
import React, { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import PropTypes from 'prop-types'
import IconSucess from '@/shared/icon/sucess'
import IconPlay from '@/shared/icon/play'
import IconAchievement from '@/shared/icon/achievement'
import { getParentRecentActivity } from '@/api/parent'
import { getSchoolRecentActivity } from '@/api/school'
import { getTimeAgo } from '@/shared/utils'
import { useAuth } from '@/shared/context/auth-context'

function RecentActivity({ childId, eRole = 'parent' }) {
  const [showAll, setShowAll] = useState(false)
  const { userRole } = useAuth()
  const isTeacher = eRole === 'teacher' || userRole === 'teacher'

  const { data: activities = [] } = useQuery({
    queryKey: [isTeacher ? 'schoolRecentActivity' : 'parentRecentActivity', childId],
    queryFn: async () => {
      if (isTeacher) {
        const res = await getSchoolRecentActivity({ childId })
        return res?.data?.data?.activities || []
      }
      const res = await getParentRecentActivity({ childId })
      return res?.data?.data?.activities || []
    },
    enabled: !!childId
  })

  const visibleActivities = useMemo(() => {
    if (showAll) return activities
    return activities.slice(0, 3)
  }, [activities, showAll])

  const getIconConfig = (type) => {
    switch (type) {
      case 'video_complete':
        return { icon: <IconSucess />, className: 'p-2 bg-[#22C55E]' }
      case 'video_watch':
        return { icon: <IconPlay />, className: 'p-2 bg-[#A855F7]' }
      case 'badge_earned':
        return { icon: <IconAchievement bgColor="#EAB308" />, className: 'bg-[#EAB308]' }
      default:
        return { icon: <IconPlay />, className: 'p-2 bg-primary' }
    }
  }

  if (!childId || activities.length === 0) {
    return null
  }

  return (
    <div className='p-6 mxs:p-4 bg-neutral-50 rounded-xl mt-7 mxs:mt-5'>
      <div className='flex items-center justify-between mb-4'>
        <h6 className='text-lg mxs:text-base font-medium text-white'>Recent Activity</h6>
        {activities.length > 3 ? (
          <button
            type='button'
            onClick={() => setShowAll((prev) => !prev)}
            className='text-sm font-medium text-primary hover:underline'
          >
            {showAll ? 'View less' : 'View all'}
          </button>
        ) : null}
      </div>
      <div className='space-y-3'>
        {visibleActivities.map((activity) => {
          const iconCfg = getIconConfig(activity.eActivityType)
          return (
            <div key={activity._id} className='flex items-center gap-3 bg-neutral-80 rounded-xl p-4'>
              <span className={`w-10 h-10 mxs:w-8 mxs:h-8 p-2 rounded-full text-white  ${iconCfg.className}`}>
                {iconCfg.icon}
              </span>
              <div>
                <p className='text-base mxs:text-sm text-neutral-950 font-medium'>
                  {activity.sTitle || 'Activity'}
                </p>
                <p className='mt-1 text-xs text-neutral-700'>
                  {getTimeAgo(activity.dActivityDate || activity.dCreatedAt)}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

RecentActivity.propTypes = {
  childId: PropTypes.string,
  eRole: PropTypes.string
}

export default RecentActivity
