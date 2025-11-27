import Button from '@/shared/ui/button'
import React, { useState, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import IconSuccessCircle from '@/shared/icon/successCircle'
import IconPremiumSimple from '@/shared/icon/premiumSimple'
import { addParentChild } from '@/api/parent'
import { addSchoolStudent } from '@/api/school'
import { showToaster } from '@/shared/components/toaster/helper'
import { useQueryClient } from '@tanstack/react-query'
import Link from 'next/link'
import { getTrialEndDate } from '@/shared/utils'

function AddedSuccessfully({ onClose, childData, userRole }) {
  const [loading, setLoading] = useState(false)
  const [childId, setChildId] = useState(null)
  const queryClient = useQueryClient()
  const hasSubmitted = useRef(false)

  useEffect(() => {
    if (childData && !hasSubmitted.current) {
      hasSubmitted.current = true
      submitChildData()
    }
  }, [childData])

  const isTeacher = userRole === 'teacher'
  const entityName = isTeacher ? 'Student' : 'Child'

  const submitChildData = async () => {
    try {
      setLoading(true)
      const response = isTeacher ? await addSchoolStudent(childData) : await addParentChild(childData)

      if (response?.data) {
        showToaster({ msg: response.data.message, eType: 's' })
        setChildId(response?.data?.data?.student?._id || null)

        if (isTeacher) {
          queryClient.invalidateQueries({ queryKey: ['schoolStudents'] })
        } else {
          queryClient.invalidateQueries({ queryKey: ['parentChildren'] })
        }
      }
    } catch (error) {
      showToaster({ msg: error.response?.data?.message, eType: 'e' })
      onClose(false)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <>
        <h6 className='text-xl mxs:text-base font-semibold text-white'>Adding {entityName}...</h6>
        <p className='text-sm mxs:text-xs text-neutral-800 mt-1.5'>Please wait while we add {childData?.sName || `your ${entityName.toLowerCase()}`}.</p>
        <div className='border text-center border-neutral-200 rounded-xl bg-neutral-50 px-6 py-10 mxs:py-5 mxs:px-4 mt-6 mxs:mt-4'>
          <div className='animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full mx-auto'></div>
          <p className='text-lg mxs:text-base font-medium text-neutral-950 mt-4'>Adding {entityName}...</p>
        </div>
      </>
    )
  }

  return (
        <>
            <h6 className='text-xl mxs:text-base font-semibold text-white'>🎉 {entityName} Successfully Added!</h6>
            <p className='text-sm mxs:text-xs text-neutral-800 mt-1.5'>{childData?.sName || 'John Deo'} has been enrolled.</p>
            <div className='border text-center border-neutral-200 rounded-xl bg-neutral-50 px-6 py-10 mxs:py-5 mxs:px-4 mt-6 mxs:mt-4'>
                <span className='w-12 h-12 block mx-auto bg-primary-600 rounded-full p-3 text-neutral-950'><IconSuccessCircle /></span>
                <p className='text-xl mxs:text-base font-bold text-neutral-950 mt-3'>{childData?.sName || 'John Deo'} Added Successfully!</p>
                <p className='text-sm mxs:text-xs text-neutral-950 mt-3'>7-day trial started. Trial ends on {getTrialEndDate()}.</p>
            </div>
            {childData?.plan === 'premium' && (
              <div className='bg-neutral-80 p-6 mxs:p-4 mt-6 mxs:mt-4 rounded-xl'>
                  <p className='text-base font-semibold text-neutral-900 flex items-center gap-3'><span className='w-6 h-6'><IconPremiumSimple /></span> Premium Plan Summary</p>
                  <div className='flex items-center justify-between gap-2 mt-6 mxs:mt-4'>
                      <p className='text-base mxs:text-sm text-neutral-800'>Plan Type:</p>
                      <p className='text-base mxs:text-sm font-medium text-neutral-950'>Premium (monthly)</p>
                  </div>
                  <div className='flex items-center justify-between gap-2 mt-4 mxs:mt-2.5'>
                      <p className='text-base mxs:text-sm text-neutral-800'>Amount Paid:</p>
                      <p className='text-base mxs:text-sm text-neutral-950'>$299</p>
                  </div>
                  <div className='flex items-center justify-between gap-2 mt-4 mxs:mt-2.5'>
                      <p className='text-base mxs:text-sm text-neutral-800'>Start Date:</p>
                      <p className='text-base mxs:text-sm text-neutral-950'>08/10/2025</p>
                  </div>
                  <div className='flex items-center justify-between gap-2 mt-4 mxs:mt-2.5'>
                      <p className='text-base mxs:text-sm text-neutral-800'>Renewal Date:</p>
                      <p className='text-base mxs:text-sm text-neutral-950'>Nov 8, 2025</p>
                  </div>
              </div>
            )}
            <div className='mt-6 pt-6 mxs:pt-4 mxs:mt-4 border-t border-neutral-200 grid grid-cols-2 mxs:grid-cols-1 gap-3'>
                <Button onClick={() => onClose(true)} variant='Darkgray' className='!w-full'>Close</Button>
                {childId ? (
                  <Link href={`/child-detail/${childId}?eRole=${userRole || 'parent'}`} className='w-full' onClick={() => onClose(true)}>
                    <Button className='w-full'>{isTeacher ? 'View Students' : 'View Child'}</Button>
                  </Link>
                ) : (
                  <Link href={`/child-detail?eRole=${userRole || 'parent'}`} className='w-full' onClick={() => onClose(true)}>
                    <Button className='w-full'>{isTeacher ? 'View Students' : 'View Child'}</Button>
                  </Link>
                )}
            </div>
        </>
  )
}
AddedSuccessfully.propTypes = {
  onClose: PropTypes.func.isRequired,
  childData: PropTypes.object,
  userRole: PropTypes.string
}

export default AddedSuccessfully
