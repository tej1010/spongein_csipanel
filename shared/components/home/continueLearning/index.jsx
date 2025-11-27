'use client'
import React from "react"
import ButtonArrow from '@/shared/ui/buttonArrow'

import ContinueLearningCard from "./continueLearning"
import propTypes from "prop-types"
function ContinueLearning({ data }) {
  const colors = [{ color: 'yellow', textColor: 'text-neutral-50' }, { color: 'sky', textColor: 'text-white' }, { color: 'primary', textColor: 'text-white' }]
  return (
    <>
      <div className='flex items-center justify-between mb-4 mt-9 mxs:mt-5'>
        <h2 className='text-xl mxs:text-sm font-bold text-neutral-950'>Continue Learning</h2>
        <ButtonArrow href='/my-learning' title='View All' />
      </div>
      <div className="grid grid-cols-3 mxsm:flex mxsm:overflow-x-auto gap-6 mxsm:gap-4 mxsm:-mr-3">
        {data?.map((item, index) => (
          <ContinueLearningCard className='mxsm:w-[328px] flex-shrink-0' key={item?._id} colors={colors[index]} data={item} />
        ))}
      </div>

    </>
  )
}

export default ContinueLearning
ContinueLearning.propTypes = {
  data: propTypes.array.isRequired
}
