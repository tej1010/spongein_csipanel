'use client'
import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import MyImage from '@/shared/ui/myImage'
import Toggle from '@/shared/ui/toggle'
import IconDelete from '@/shared/icon/delete'
import IconEyeOpen from '@/shared/icon/eyeOpen'
import Link from 'next/link'
import IconBook from '@/shared/icon/book'
import IconBadges from '@/shared/icon/badges'
import IconOutlineClock from '@/shared/icon/outlineClock'
import { getImageUrl, getTimeAgo } from '@/shared/utils'
import { SUBSCRIPTION_TYPE_LABELS } from '@/shared/constant'
import NoProfile from '@/assets/images/no-profile.svg'
import { updateSchoolStudentStatus, deleteSchoolStudent } from '@/api/school'
import { showToaster } from '@/shared/components/toaster/helper'
import useModal from '@/shared/components/modalProvider/useModal'
import StatusChangeModal from './StatusChangeModal'
import DeleteStudentModal from './DeleteStudentModal'

function StudentRow({ student }) {
  const [isEnabled, setIsEnabled] = useState(student?.eStatus === 'active')
  const queryClient = useQueryClient()
  const { openModal } = useModal()

  const name = student?.sName || '—'
  const gradeName = student?.iGradeId?.sName || '—'
  const age = student?.oUserDetails?.nAge ?? '—'
  const avatar = getImageUrl(student?.sImage) || NoProfile
  const subscriptionType = SUBSCRIPTION_TYPE_LABELS[student?.iSubscriptionId?.eType] || 'Freemium'
  const isPremium = student?.iSubscriptionId?.eType === 'P'
  const badgeClass = isPremium ? 'bg-sky text-white' : 'bg-neutral-200 text-neutral-950'
  const activeCourses = Array.isArray(student?.activeSubjects) ? student?.activeSubjects?.length : 0
  const badgesEarned = Array.isArray(student?.completedSubjects) ? student?.completedSubjects?.length : 0
  const lastSeen = student?.dLastSeen ? getTimeAgo(student.dLastSeen) : '-'
  const progress = activeCourses > 0 ? Math.round((badgesEarned / activeCourses) * 100) : 0

  const { mutate: updateStatus, isPending } = useMutation({
    mutationKey: ['updateSchoolStudentStatus', student?._id],
    mutationFn: (status) => updateSchoolStudentStatus(student?._id, status),
    onSuccess: (response, status) => {
      showToaster({
        msg: response?.data?.message || `Student status updated to ${status} successfully`,
        eType: 's'
      })
      queryClient.invalidateQueries({ queryKey: ['schoolStudents'] })
    },
    onError: (error, status) => {
      // Revert the toggle state on error
      setIsEnabled(status === 'inactive')
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to update student status'
      showToaster({ msg: errorMessage, eType: 'e' })
    }
  })

  const { mutate: deleteStudent, isPending: isDeleting } = useMutation({
    mutationKey: ['deleteSchoolStudent', student?._id],
    mutationFn: () => deleteSchoolStudent(student?._id),
    onSuccess: (response) => {
      showToaster({
        msg: response?.data?.message || 'Student deleted successfully',
        eType: 's'
      })
      queryClient.invalidateQueries({ queryKey: ['schoolStudents'] })
    },
    onError: (error) => {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to delete student'
      showToaster({ msg: errorMessage, eType: 'e' })
    }
  })

  const handleDelete = async () => {
    const studentName = student?.sName || 'this student'

    try {
      const result = await openModal(DeleteStudentModal, null, {
        studentName
      })

      if (result?.isSucceed) {
        deleteStudent()
      }
    } catch (error) {
      // If modal fails to open, do nothing
      console.error('Failed to open delete modal:', error)
    }
  }

  const handleToggleChange = async (checked) => {
    const status = checked ? 'active' : 'inactive'
    const isActivating = checked
    const studentName = student?.sName || 'this student'

    try {
      const result = await openModal(StatusChangeModal, null, {
        studentName,
        isActivating
      })

      if (result?.isSucceed) {
        setIsEnabled(checked)
        updateStatus(status)
      } else {
        // User cancelled, keep the toggle in its original state
        // The toggle component should handle this automatically, but we ensure state is correct
        setIsEnabled(!checked)
      }
    } catch (error) {
      // If modal fails to open, revert toggle state
      setIsEnabled(!checked)
    }
  }

  return (
        <div className='p-6 mxsm:p-5 bg-neutral-50 rounded-xl capitalize'>
            <div className='flex items-center justify-between mxsm:flex-col mxsm:w-full mxsm:items-start gap-4'>
                <div className='flex items-center gap-6'>
                    <div className="form-group !mb-0">
                        <input id={`checkbox-${student?._id}`} type="checkbox" name="bTermsAndConditions" />
                        <label htmlFor={`checkbox-${student?._id}`} className=' before:!mr-0'></label>
                    </div>
                    <div className='flex items-center gap-3'>
                        <MyImage src={avatar} width={48} height={48} className='w-12 h-12 mxs:w-10 mxs:h-10 rounded-full object-cover flex-shrink-0' alt='StudentAvatar' />
                        <div>
                            <p className='text-base mxs:text-sm font-medium text-white'>{name}<span className={`py-1 px-2 text-xs mxs:text-[10px]/[14px] font-medium ${badgeClass} rounded-[20px] ml-3.5`}>{subscriptionType}</span></p>
                            <div className='flex items-center gap-2 mt-1'>
                                <span className='text-sm mxs:text-xs text-neutral-800'>{gradeName}</span>
                                <span className='w-0.5 h-0.5 rounded-full bg-neutral-800 block flex-shrink-0' />
                                <span className='text-sm mxs:text-xs text-neutral-800'>Age {age}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='flex items-center mxsm:flex-col mxsm:items-start gap-7 mxsm:gap-5'>
                    <div className='flex items-center mxsm:justify-between mxsm:w-full gap-7'>
                        <div className='text-center'>
                            <p className='text-sm mxs:text-xs font-bold text-white flex items-center gap-1.5 justify-center'><span className='text-neutral-600 inline-block w-5 h-5'><IconBook /></span>{activeCourses}</p>
                            <p className='text-sm mxs:text-xs text-neutral-800 mt-0.5'>Course</p>
                        </div>
                        <div className='text-center'>
                            <p className='text-sm mxs:text-xs font-bold text-white flex items-center gap-1.5 justify-center'><span className='text-yellow inline-block w-5 h-5'><IconBadges /></span>{badgesEarned}</p>
                            <p className='text-sm mxs:text-xs text-neutral-800 mt-0.5'>Badges</p>
                        </div>
                        <div className='text-center'>
                            <p className='text-sm mxs:text-xs font-bold text-white'>{progress}%</p>
                            <p className='text-sm mxs:text-xs text-neutral-800 mt-0.5'>Progress</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-7 mxsm:w-full'>
                        <p className='items-center text-xs text-neutral-800 gap-2 hidden mxsm:flex'><span className='w-4 h-4 block flex-shrink-0'><IconOutlineClock /></span> Last login: {lastSeen}</p>
                        <Toggle
                            checked={isEnabled}
                            onChange={handleToggleChange}
                            disabled={isPending}
                        />
                        <Link href={`/child-detail/${student?._id}?eRole=teacher`} className='bg-neutral-80 border border-neutral-100 rounded-xl w-12 h-12 p-3 text-neutral-900 flex-shrink-0'>
                            <IconEyeOpen />
                        </Link>
                        <button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className='bg-neutral-80 border border-neutral-100 rounded-xl w-12 h-12 p-3 text-primary flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            <IconDelete />
                        </button>
                    </div>
                </div>
            </div>
            <p className='flex items-center text-xs text-neutral-800 gap-2 mt-3 mxsm:hidden'><span className='w-4 h-4 block flex-shrink-0'><IconOutlineClock /></span> Last login: {lastSeen}</p>
        </div>
  )
}

StudentRow.propTypes = {
  student: PropTypes.object
}

export default StudentRow
