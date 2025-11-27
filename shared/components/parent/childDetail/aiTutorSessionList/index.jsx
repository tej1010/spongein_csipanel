'use client'
import React, { useState } from 'react'
import Breadcrumb from '@/shared/ui/breadcrumb'
import Profile from '@/assets/images/no-profile.svg'
import MyImage from '@/shared/ui/myImage'
import Button from '@/shared/ui/button'
import IconDownload from '@/shared/icon/download'
import Pagination from '@/shared/ui/pagination'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { getParentAiTutorSessions, getParentChildren } from '@/api/parent'
import { getSchoolStudents } from '@/api/school'
import { useAuth } from '@/shared/context/auth-context'
import PropTypes from 'prop-types'
import { calculateDuration, formatDate, formatTimeApi } from '@/shared/utils'
import Loader from '@/shared/ui/loaders'

function AITutorSessionList({ childId }) {
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10
  const { userRole } = useAuth()
  const isTeacher = userRole === 'teacher'
  const isParent = userRole === 'parent'

  const { data: sessionsData, isLoading } = useQuery({
    queryKey: ['parentAiTutorSessions', childId, currentPage],
    queryFn: () => getParentAiTutorSessions(childId, {
      start: (currentPage - 1) * pageSize,
      limit: pageSize
    }),
    enabled: !!childId
  })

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

  const sessions = sessionsData?.results || []
  const totalSessions = sessionsData?.total || 0
  const totalPages = Math.ceil(totalSessions / pageSize)
  const childData = childrenData?.[0] || null
  const childName = childData?.sName || 'Child'
  const endSession = Math.min(currentPage * pageSize, totalSessions)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const getSessionSubject = (session) => {
    if (session?.oConversation?.sUserText) {
      return session?.oConversation?.sUserText
    }
    return `${session?.oLanguage?.sName || 'AI Tutor'} Session`
  }

  const getChildDetailUrl = () => {
    const baseUrl = `/child-detail/${childId}`
    return isTeacher ? `${baseUrl}?eRole=teacher` : baseUrl
  }

  return (
    <div className='py-11'>
      <div className='container capitalize'>
        <Breadcrumb items={[
          { label: 'Dashboard', href: '/' },
          { label: childName, href: getChildDetailUrl() },
          { label: 'AI Tutor Sessions', href: '#' }
        ]} />
        <div className='flex items-center mxs:flex-col mxs:items-start justify-between gap-5 mt-6'>
          <div className='flex items-center gap-2 mt-5 mxs:mt-4'>
            <MyImage width={48} height={48} src={Profile} className='w-12 h-12 mxs:w-10 mxs:h-10 flex-shrink-0 object-cover rounded-full border-2 border-primary' alt='Profile' />
            <div>
              <p className='text-2xl mxs:text-sm font-bold text-white'>{childName}</p>
              <div className='mt-1.5 flex items-center flex-wrap gap-3 mxs:gap-2 text-sm mxs:text-xs text-neutral-600'>
                <p>Track all AI tutor interactions for your child</p>
                <span className='w-1 h-1 rounded-full bg-neutral-600' />
                <p>Grade {childData?.iGradeId?.sName || 'Grade not found'}</p>
                <span className='w-1 h-1 rounded-full bg-neutral-600' />
                <p>Age {childData?.oUserDetails?.nAge || '-'}</p>
              </div>
            </div>
          </div>
          <Button className='!px-4 !py-2 mxs:w-full'><span className='w-4 h-4 flex-shrink-0'><IconDownload /></span>Download PDF</Button>
        </div>
        <div className='bg-neutral-50 rounded-xl mt-6 overflow-hidden'>
          <div className='px-4 py-5 mxs:px-3 flex mxs:flex-col mxs:items-start items-center justify-between bg-neutral-80 gap-3 mxs:gap-2'>
            <p className='text-xl mxs:text-lg font-semibold text-white'>Sessions History</p>
            <div className='flex items-center gap-3'>
              <p className='text-sm mxs:text-xs text-neutral-600'>
                Showing {endSession} of {totalSessions} sessions
              </p>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                onPreviousPage={handlePreviousPage}
                onNextPage={handleNextPage}
              />
            </div>
          </div>
          {isLoading ? (
            <div className='flex justify-center items-center py-8'>
              <Loader />
            </div>
          ) : (
            sessions?.length > 0 ? (
              sessions?.map((session) => (
                <div key={session?._id} className='flex items-center justify-between p-6 mxs:p-4 relative border-t border-neutral-200'>
                  <Link href={`/child-detail/${childId}/ai-tutor-session-list/${session?.iExternalSessionId}`} className='absolute top-0 left-0 z-10 w-full h-full' />
                  <div>
                    <p className='text-lg mxs:text-sm text-white'>{getSessionSubject(session)}</p>
                    <p className='text-sm mxs:text-xs text-neutral-600 mt-2'>
                      {formatDate(session?.dCreatedAt)} • {formatTimeApi(session?.dStartedAt)} - {formatTimeApi(session?.dEndedAt)}
                    </p>
                  </div>
                  <p className='text-xs mxs:text-[10px]/[14px] text-neutral-700'>
                    {calculateDuration(session?.dStartedAt, session?.dEndedAt)}
                  </p>
                </div>
              ))
            ) : (
              <div className='p-6 mxs:p-4 text-center'>
                <p className='text-neutral-600'>No AI tutor sessions found</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}

AITutorSessionList.propTypes = {
  childId: PropTypes.string
}

export default AITutorSessionList
