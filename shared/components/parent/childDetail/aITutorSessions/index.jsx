import Button from '@/shared/ui/button'
import ButtonArrow from '@/shared/ui/buttonArrow'
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { getParentAiTutorSessions } from '@/api/parent'
import PropTypes from 'prop-types'
import Link from 'next/link'
import { getTimeAgo } from '@/shared/utils'
import NoData from '@/shared/ui/noData'

function AITutorSessions({ childId }) {
  const { data: sessionsData } = useQuery({
    queryKey: ['parentAiTutorSessions', childId],
    queryFn: () => getParentAiTutorSessions(childId),
    enabled: !!childId
  })

  const sessions = sessionsData?.results || []

  return (
    <div className='p-6 mxs:p-4 bg-neutral-50 rounded-xl'>
      <div className='flex items-center justify-between gap-3 mb-4'>
        <p className='text-lg mxs:text-base font-medium text-neutral-950'>AI Tutor Sessions</p>
        <ButtonArrow href={`/child-detail/${childId}/ai-tutor-session-list`} />
      </div>
      <div className='space-y-4'>
        {sessions?.length === 0 && (
          <NoData
            message='No AI Sessions Conversations found.'
            className='p-4 [&>div]:mb-2 [&>div>img]:w-40 [&>p]:text-xl [&>p]:mxs:text-sm'
          />
        )}
        {sessions?.slice(0, 3).map((session) => {
          const sessionTitle = session?.oConversation?.sUserText ||
            session?.sTitle ||
            session?.sSubject ||
            'AI Tutor Session'

          const sessionDescription = session?.oConversation?.sUserText ||
            session?.sDescription ||
            session?.sSubject ||
            'No conversation available'

          return (
            <div key={session?._id} className='bg-neutral-80 rounded-xl p-4'>
              <div className='flex justify-between'>
                <div>
                  <p className='text-base mxs:text-sm font-medium text-neutral-950'>
                    {sessionTitle}
                  </p>
                  <p className='text-sm mxs:text-xs text-neutral-700 mt-1'>
                    &ldquo;{sessionDescription}&quot;
                  </p>
                </div>
                <p className='text-sm mxs:text-xs text-neutral-600'>
                  {getTimeAgo(session?.dCreatedAt)}
                </p>
              </div>
              <Link href={`/child-detail/${childId}/ai-tutor-session-list/${session?.iExternalSessionId}`}>
                <Button className='!text-sm !py-1 !px-2 !rounded mt-3'>Review Session</Button>
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}

AITutorSessions.propTypes = {
  childId: PropTypes.string
}

export default AITutorSessions
