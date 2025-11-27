import IconAngleRight from '@/shared/icon/angleRight'
import IconChampion from '@/shared/icon/champion'
import IconEyeOpen from '@/shared/icon/eyeOpen'
import Button from '@/shared/ui/button'
import React from 'react'

function AssessmentResult() {
  return (
        <div className='container pb-6'>
            <div className='border border-neutral-200 bg-neutral-50 rounded-xl p-[60px] mxs:p-5'>
                <div className='text-center'>
                    <span className='w-[100px] h-[100px] mxs:w-14 mxs:h-14 mx-auto block'><IconChampion /></span>
                    <h6 className='text-[32px] mxs:text-2xl font-bold text-white mt-6 mxs:mt-3'>Badge Earned!</h6>
                    <p className='text-base mxs:text-xs font-medium text-neutral-700 mt-4 mxs:mt-2'>Perfect score! You’ve unlocked the Champion Badge.</p>
                </div>
                <div className='grid grid-cols-2 mxs:grid-cols-1 gap-10 mxs:gap-5 mt-6'>
                    <div className='p-6 mxs:p-3.5 border border-green bg-green/10 text-center rounded-xl'>
                        <p className='text-[28px]/[36px] mxs:text-xl font-semibold text-green'>10</p>
                        <p className='text-base mxs:text-sm text-white mt-4 mxs:mt-2'>Correct</p>
                    </div>
                    <div className='p-6 mxs:p-3.5 border border-primary bg-primary/10 text-center rounded-xl'>
                        <p className='text-[28px]/[36px] mxs:text-xl font-semibold text-primary'>0</p>
                        <p className='text-base mxs:text-sm text-white mt-4 mxs:mt-2'>Incorrect</p>
                    </div>
                </div>
                <div className='text-center p-6 bg-neutral-0 rounded-xl mt-9 mxs:mt-5 space-y-6 mxs:space-y-3'>
                    <h6 className='text-2xl mxs:text-lg text-neutral-800 font-medium'>Final Score</h6>
                    <p className='text-[40px]/[52px] mxs:text-3xl font-semibold text-green'>100%</p>
                    <p className='text-base mxs:text-xs text-neutral-900'>You passed! Well done on completing the assessment.</p>
                </div>
                <div className='flex items-center justify-center mxs:flex-col mxs:items-start gap-11 mxs:gap-4 mt-9 mxs:mt-4'>
                    <Button className='mxs:w-full'><span className='w-6 h-6'><IconEyeOpen /></span>Review Answers</Button>
                    <Button variant='lightGray' className='mxs:w-full'>Next Episode<span className='w-6 h-6'><IconAngleRight /></span></Button>
                </div>
            </div>
        </div>
  )
}

export default AssessmentResult
