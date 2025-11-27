"use client"
import IconPlus from '@/shared/icon/plus'
import Button from '@/shared/ui/button'
import React from 'react'
import AddChildModal from '../addChildModal'
import useModal from '../../../modalProvider/useModal'
import PropTypes from 'prop-types'

function WelcomeSectionParent({ childrenData, gradesData }) {
  const { openModal } = useModal()
  function handleAddChild() {
    openModal(AddChildModal, null, { gradesData })
  }

  return (
        <>
            <div className='flex items-center mxs:flex-col mxs:items-start gap-3'>
                <div className='flex-grow'>
                    <h1 className='text-[28px]/[36px] mxs:text-base font-bold text-[#F3F4F6] capitalize'>Welcome back, {childrenData?.[0]?.aParents?.[0]?.sName || 'Parent'}!</h1>
                    <p className='text-base mxs:text-xs mt-1 mxs:mt-0.5'>Here&apos;s what&apos;s happening with your children today</p>
                </div>
                <Button onClick={handleAddChild} className='!px-4 !py-2 mxs:w-full'><span className='w-6 h-6'><IconPlus /></span>Add Child</Button>
            </div>
        </>
  )
}

export default WelcomeSectionParent

WelcomeSectionParent.propTypes = {
  childrenData: PropTypes.array,
  gradesData: PropTypes.object
}
