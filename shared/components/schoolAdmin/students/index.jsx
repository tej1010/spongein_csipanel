'use client'
import React, { useState, useCallback, useMemo } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getSchoolStudents } from '@/api/school'
import { getGradList } from '@/api/user'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'
import IconPerson from '@/shared/icon/person'
import IconPlus from '@/shared/icon/plus'
import Button from '@/shared/ui/button'
import IconOutlineClock from '@/shared/icon/outlineClock'
import IconCap from '@/shared/icon/cap'
import CustomSelect from '@/shared/ui/select'
import IconCard from '@/shared/icon/card'
import IconShareNew from '@/shared/icon/shareNew'
import StudentRow from './studentRow'
import useModal from '@/shared/components/modalProvider/useModal'
import AddChildModal from '@/shared/components/parent/parentDashboard/addChildModal'
import NoData from '@/shared/ui/noData'
import { PageLoader } from '@/shared/ui/loaders'
import { PLAN_OPTIONS, STATUS_OPTIONS } from '@/shared/constant'

function Students() {
  const { openModal } = useModal()
  const queryClient = useQueryClient()
  const [selectedGrade, setSelectedGrade] = useState(null)
  const [selectedStatus, setSelectedStatus] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)

  const {
    data: gradesList,
    onScrollBottom: handleGradeMenuScrollToBottom,
    onSearch: handleGradeSearch,
    isFetchingNextPage: isGradeFetchingNextPage,
    isFetching: isGradeFetching
  } = useGenericInfiniteQuery({
    queryKey: 'gradeList',
    queryFn: ({ start, limit }) => getGradList({ start, limit }),
    basePayload: {},
    limit: 10,
    getList: (page) => page?.data?.data?.results || [],
    getTotal: (page) => page?.data?.data?.total || 0,
    searchEnabled: true,
    enabled: true
  })

  const handleGradeInputChange = useCallback((val) => {
    handleGradeSearch(val)
  }, [handleGradeSearch])

  const { data, isLoading } = useQuery({
    queryKey: ['schoolStudents', selectedGrade?._id, selectedStatus?.value, selectedPlan?.value],
    queryFn: () => {
      const params = {}
      if (selectedGrade?._id) {
        params.grade = selectedGrade?._id
      }
      if (selectedStatus?.value) {
        params.status = selectedStatus?.value
      }
      if (selectedPlan?.value) {
        params.plan = selectedPlan?.value
      }
      return getSchoolStudents(params)
    },
    select: (response) => response?.data?.data || {}
  })

  const handleAddStudent = async () => {
    const result = await openModal(AddChildModal)
    if (result) {
      queryClient.invalidateQueries({ queryKey: ['schoolStudents'] })
    }
  }

  const handleGradeChange = (selected) => {
    setSelectedGrade(selected)
  }

  const handleStatusChange = (selected) => {
    setSelectedStatus(selected)
  }

  const handlePlanChange = (selected) => {
    setSelectedPlan(selected)
  }

  const students = data?.results || []
  const totalStudents = data?.total || 0
  const activeStudents = data?.stats?.nActiveStudents || 0
  const inactiveStudents = data?.stats?.nInactiveStudents || 0

  const studentStats = useMemo(() => [
    {
      id: 'total',
      icon: <IconPerson />,
      count: totalStudents,
      label: 'Total Students',
      color: 'text-primary'
    },
    {
      id: 'active',
      icon: <IconCap />,
      count: activeStudents,
      label: 'Active Students',
      color: 'text-sky'
    },
    {
      id: 'inactive',
      icon: <IconOutlineClock />,
      count: inactiveStudents,
      label: 'Inactive Students',
      color: 'text-yellow'
    }
  ], [totalStudents, activeStudents, inactiveStudents])

  if (isLoading) {
    return <PageLoader text='Loading students...' />
  }

  return (
        <div className='py-11 mxs:py-6'>
            <div className=' container'>
                <div className='flex items-center mxs:flex-col mxs:items-start gap-3'>
                    <div className='flex-grow'>
                        <h1 className='text-2xl mxs:text-lg font-bold text-[#F3F4F6]'>All Students</h1>
                        <p className='text-base mxs:text-xs mt-1 mxs:mt-0.5'>Manage and monitor all enrolled students</p>
                    </div>
                    <Button onClick={handleAddStudent} className='!px-4 !py-2 mxs:w-full'><span className='w-6 h-6'><IconPlus /></span>Add Student</Button>
                </div>
                <div className='mt-6 mxs:mt-4 grid grid-cols-3 sm:grid-cols-2 mxs:grid-cols-2 gap-6 mxs:gap-2.5'>
                    {studentStats?.map((stat) => (
                        <div key={stat?.id} className='flex gap-5 p-5 mxs:p-3.5 mxs:gap-3.5 bg-neutral-50 rounded-xl'>
                            <span className={`w-10 h-10 mxs:w-7 mxs:h-7 block ${stat?.color} flex-shrink-0`}>
                                {stat?.icon}
                            </span>
                            <div>
                                <h6 className='text-2xl mxs:text-lg font-bold text-white'>{stat?.count}</h6>
                                <p className='mt-2 text-sm mxs:text-xs text-neutral-800'>{stat?.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='flex items-center mxsm:flex-col mxsm:items-start justify-between gap-4 py-6 mxs:py-4'>
                    <div className='flex items-center mxs:grid mxs:grid-cols-2 mxs:w-full gap-3'>
                        <CustomSelect
                            parentClass='w-[164px] mxs:w-full'
                            className='student-detail-select'
                            placeholder='All Grades'
                            value={selectedGrade}
                            onChange={handleGradeChange}
                            options={gradesList}
                            getOptionLabel={(option) => option?.sName}
                            getOptionValue={(option) => option?._id}
                            onInputChange={handleGradeInputChange}
                            onMenuScrollToBottom={handleGradeMenuScrollToBottom}
                            isLoading={isGradeFetching || isGradeFetchingNextPage}
                            storeCompleteObject={true}
                            isClearable
                        />
                        <CustomSelect
                            parentClass='w-[164px] mxs:w-full'
                            className='student-detail-select'
                            placeholder='All status'
                            value={selectedStatus}
                            onChange={handleStatusChange}
                            options={STATUS_OPTIONS}
                            getOptionLabel={(option) => option?.label}
                            getOptionValue={(option) => option?.value}
                            storeCompleteObject={true}
                            isClearable
                        />
                        <CustomSelect
                            parentClass='w-[164px] mxs:w-full'
                            className='student-detail-select'
                            placeholder='All Plans'
                            value={selectedPlan}
                            onChange={handlePlanChange}
                            options={PLAN_OPTIONS}
                            getOptionLabel={(option) => option?.label}
                            getOptionValue={(option) => option?.value}
                            storeCompleteObject={true}
                            isClearable
                        />
                    </div>
                    <div className='flex items-center flex-wrap gap-3'>
                        <div className="form-group !mb-0">
                            <input id="html" type="checkbox" name="bTermsAndConditions" />
                            <label htmlFor="html" className="text-base text-white font-medium">Select all students</label>
                        </div>
                        <Button variant='red-outline-btn' className='!px-4 !py-2'><span className='w-6 h-6 block'><IconCard /></span> Bulk Pay (0)</Button>
                        <Button variant='sky-outline-btn' className='!px-4 !py-2'><span className='w-6 h-6 block'><IconShareNew /></span> Share Payment Link</Button>
                    </div>
                </div>
                <div className='space-y-4 sm:grid-cols-2 sm:grid sm:gap-4 sm:space-y-0'>
                  {students?.length > 0 ? (
                    students?.map(student => (
                      <StudentRow key={student?._id} student={student} />
                    ))
                  ) : (
                    <NoData message='No students found' />
                  )}
                </div>
            </div>
        </div>
  )
}

export default Students
