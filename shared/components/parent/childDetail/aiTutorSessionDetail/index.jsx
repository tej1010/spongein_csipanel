'use client'
import React from 'react'
import Profile from '@/assets/images/no-profile.svg'
import IconDownload from '@/shared/icon/download'
import Breadcrumb from '@/shared/ui/breadcrumb'
import Button from '@/shared/ui/button'
import MyImage from '@/shared/ui/myImage'
import IconArrowRight from '@/shared/icon/arrowRight'
import Link from 'next/link'
import IconConversation from '@/shared/icon/conversation'
import Avtar from '@/assets/images/avtar-2.jpg'
import IconRobort from '@/shared/icon/robort'
import { useQuery } from '@tanstack/react-query'
import { getParentAiTutorConversation, getParentChildren } from '@/api/parent'
import { getSchoolStudents } from '@/api/school'
import { useAuth } from '@/shared/context/auth-context'
import PropTypes from 'prop-types'
import { calculateDuration, formatDate, formatTimeApi, getImageUrl } from '@/shared/utils'
import Loader from '@/shared/ui/loaders'

function AiTutorSessionDetail({ childId, iExternalSessionId }) {
  const { userRole } = useAuth()
  const isTeacher = userRole === 'teacher'
  const isParent = userRole === 'parent'
  const { data: sessionsData, isLoading } = useQuery({
    queryKey: ['parentAiTutorSessions', childId, iExternalSessionId],
    queryFn: () => getParentAiTutorConversation(childId, { iSessionId: iExternalSessionId }),
    enabled: !!childId && !!iExternalSessionId
  })

  const conversationMessages = sessionsData?.results || []
  const sortedMessages = conversationMessages.sort((a, b) =>
    new Date(a?.dCreatedAt) - new Date(b?.dCreatedAt)
  )

  const { data: childrenData } = useQuery({
    queryKey: [isTeacher ? 'schoolStudents' : 'parentChildren', childId],
    queryFn: async () => {
      if (isTeacher) {
        const res = await getSchoolStudents({ childId })
        return res?.data?.data?.results || []
      } else if (isParent) {
        return await getParentChildren({ childId })
      }
      return []
    },
    enabled: !!childId && (isTeacher || isParent)
  })

  const childData = childrenData?.[0] || null
  const childName = childData?.sName || 'Child'

  const getSessionTitle = () => {
    // Get the first user message as the session title
    const firstUserMessage = sortedMessages?.find(msg => msg?.eSenderType === 'U')
    if (firstUserMessage?.sMessage) {
      return firstUserMessage?.sMessage
    }
    return 'AI Tutor Session'
  }

  return (
    <div className='py-11'>
      <div className='container capitalize'>
        <div className='flex items-center justify-between gap-3'>
          <Breadcrumb items={[
            { label: 'Dashboard', href: '/' },
            { label: childName, href: `/child-detail/${childId}` },
            { label: 'AI Tutor Sessions', href: `/child-detail/${childId}/ai-tutor-session-list` },
            { label: 'Session Detail', href: '#' }
          ]} />
          <Link href={`/child-detail/${childId}/ai-tutor-session-list`} className='flex items-center text-neutral-600 text-sm gap-2'><span className='w-4 h-4 block flex-shrink-0 rotate-180'><IconArrowRight /></span>Back to Sessions</Link>
        </div>
        <div className='flex items-center mxs:flex-col mxs:items-start justify-between gap-5 mt-6'>
          <div className='flex items-center gap-2 mt-5 mxs:mt-4'>
            <MyImage width={48} height={48} src={getImageUrl(childData?.sImage) || Profile} className='w-12 h-12 mxs:w-10 mxs:h-10 flex-shrink-0 object-cover rounded-full border-2 border-primary' alt='Profile' />
            <div>
              <p className='text-2xl mxs:text-sm font-bold text-white'>{getSessionTitle()}</p>
              <div className='mt-1.5 flex items-center flex-wrap gap-3 mxs:gap-2 text-sm mxs:text-xs text-neutral-600'>
                <p>{childName}</p>
                <span className='w-1 h-1 rounded-full bg-neutral-600' />
                <p>Grade {childData?.iGradeId?.sName || 'Grade not found'}</p>
                <span className='w-1 h-1 rounded-full bg-neutral-600' />
                <p>{sortedMessages?.length > 0 ? `${formatDate(sortedMessages[0]?.dCreatedAt)} - ${formatTimeApi(sortedMessages[0]?.dCreatedAt)}` : 'Session data not available'}</p>
                <span className='w-1 h-1 rounded-full bg-neutral-600' />
                <p>{sortedMessages?.length > 0 ? calculateDuration(sortedMessages[0]?.dCreatedAt, sortedMessages[sortedMessages?.length - 1]?.dCreatedAt) : 'Duration not available'}</p>
              </div>
            </div>
          </div>
          <Button className='!px-4 !py-2 mxs:w-full'><span className='w-4 h-4 flex-shrink-0'><IconDownload /></span>Download PDF</Button>
        </div>
        <div className='bg-neutral-50 rounded-xl mt-6 overflow-hidden'>
          {isLoading ? (
            <div className='flex justify-center items-center py-8'>
              <Loader />
            </div>
          ) : (
            <><div className='py-5 px-4'>
              <p className='text-xl mxs:text-base text-white flex items-center flex-wrap gap-3'><span className='w-6 h-6 text-primary block'><IconConversation /></span> Session Conversation</p>
              <p className='text-sm mxs:text-xs text-neutral-600 mt-2'>Full chat history between {childName} and the AI Tutor</p>
            </div><div className='border-t border-neutral-200 p-6 mxs:p-4 space-y-3'>
                {sortedMessages?.length > 0 ? (
                  sortedMessages?.map((message, index) => (
                    <div key={message?._id || index}>
                      {message?.eSenderType === 'U' ? (
                        /* User Message - Right Side */
                        <div className='pl-20 sm:pl-16 mxs:pl-10'>
                          <div className='flex items-start gap-3'>
                            <div className='p-3 bg-neutral-100 rounded-lg text-sm text-white flex-grow'>
                              {message?.sMessage}
                            </div>
                            <MyImage src={Avtar} alt={childName} width={36} height={36} className='w-9 h-9 rounded-full object-cover flex-shrink-0' />
                          </div>
                          <span className='text-xs text-neutral'>{formatTimeApi(message?.dCreatedAt)}</span>
                        </div>
                      ) : (
                        /* AI Message - Left Side */
                        <div className='pr-20 sm:pr-16 mxs:pr-10'>
                          <div className='flex items-start gap-3'>
                            <span className='w-9 h-9 flex items-center justify-center bg-neutral-200 rounded-full p-2 text-primary flex-shrink-0'>
                              <IconRobort />
                            </span>
                            <div className='p-3 bg-neutral-100 rounded-lg text-sm text-white flex-grow space-y-4'>{message?.sMessage}
                            </div>
                          </div>
                          <span className='text-xs text-neutral'>{formatTimeApi(message?.dCreatedAt)}</span>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className='text-center py-8'>
                    <p className='text-neutral-600'>No conversation data available for this session</p>
                  </div>
                )}
              </div></>
          )}
        </div>
      </div>
    </div>
  )
}

AiTutorSessionDetail.propTypes = {
  childId: PropTypes.string.isRequired,
  iExternalSessionId: PropTypes.string.isRequired
}

export default AiTutorSessionDetail
