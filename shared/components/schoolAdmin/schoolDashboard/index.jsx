'use client'
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { getSchoolStudents } from '@/api/school'
import WelcomeSectionSchool from './schoolWelcomeSection'
import SchoolNameSection from './schoolNameSection'
import StudentCard from '../studentCard'
import ButtonArrow from '@/shared/ui/buttonArrow'
import SchoolFirst from './schoolFirst'

function SchoolDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['schoolStudents'],
    queryFn: () => getSchoolStudents({ limit: 9 }),
    select: (response) => response?.data?.data?.results || []
  })
  const hasStudents = Array.isArray(data) && data?.length > 0

  return (
        <div className='py-11 mxs:py-6'>
            <div className='container'>
                <WelcomeSectionSchool hasStudents={hasStudents} />
                {!isLoading && (
                  <>
                    {!hasStudents ? (
                      <SchoolFirst />
                    ) : (
                      <>
                        <SchoolNameSection/>
                        <div className='flex items-center justify-between gap-5 mt-6 '>
                          <h6 className='text-xl mxs:text-lg font-bold text-neutral-950'>Recent Students ({data?.length})</h6>
                          <ButtonArrow href='/students' title='View All' />
                        </div>
                        <div className='grid grid-cols-3 sm:grid-cols-2 mxs:grid-cols-1 gap-6 mxs:gap-4 mt-4'>
                          {data?.map((student, index) => (
                            <StudentCard key={student?._id || `student-${index}`} student={student} />
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
            </div>
        </div>
  )
}

export default SchoolDashboard
