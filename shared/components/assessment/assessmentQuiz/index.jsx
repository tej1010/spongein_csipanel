'use client'
import React, { useState } from 'react'
import IconAngleRight from '@/shared/icon/angleRight'
import IconClock from '@/shared/icon/clock'
import Button from '@/shared/ui/button'

function AssessmentQuiz() {
  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const answerOptions = [
    { id: 'a', text: 'Content that appears at the beginning of a document' },
    { id: 'b', text: 'Content that provides navigation links' },
    { id: 'c', text: 'Content that contains copyright information' },
    { id: 'd', text: 'Content that appears at the end of a document' }
  ]
  return (
        <>
            <div className='py-8 mxs:py-4 border-y border-neutral-200 bg-neutral-50'>
                <div className='container'>
                    <div className='flex items-center mxs:flex-col mxs:items-start justify-between gap-4 mxs:gap-3'>
                        <h3 className='text-[28px]/[36px] mxs:text-xl font-semibold text-neutral-950'>Financial Statements Quiz</h3>
                        <div className='flex items-center gap-10 mxs:gap-5'>
                            <p className='text-base mxs:text-xs font-medium text-neutral-950 flex items-center gap-2'><span className='text-neutral w-4 h-4'><IconClock /></span> 03:38</p>
                            <p className='text-base mxs:text-xs font-medium text-neutral-950'>Question 1 of 10</p>
                        </div>
                    </div>
                    <div className="bg-neutral-200 rounded-full h-2 w-full mt-3">
                        <div
                            className={`h-2 rounded-full bg-primary`}
                            style={{ width: `50%` }}
                        ></div>
                    </div>
                </div>
            </div>
            <div className='container py-6 mxs:py-5'>
                <div className='border border-neutral-200 bg-neutral-50 rounded-xl p-8 mxs:p-4'>
                    <h6 className='text-xl mxs:text-base font-semibold text-white'>Which content should be wrapped in i nstead of a footer?</h6>
                    <p className='mt-6 mxs:mt-2.5 text-sm mxs:text-xs text-neutral-900'>Select the most appropriate answer below.</p>
                    <div className='mt-6 space-y-3.5'>
                        {answerOptions.map((option) => (
                            <div
                                key={option.id}
                                className={`px-4 py-3 flex items-center gap-3 border rounded-lg cursor-pointer transition-all ${selectedAnswer === option.id ? 'border-white' : 'border-neutral-300 hover:border-neutral-400'
                                    }`}
                                onClick={() => setSelectedAnswer(option.id)}
                            >
                                <div className={`w-4 h-4 border-2 rounded-full flex items-center justify-center flex-shrink-0 ${selectedAnswer === option.id ? 'border-white' : 'border-neutral-300'
                                    }`}>
                                    <span className={`block w-1.5 h-1.5 bg-white rounded-full ${selectedAnswer === option.id ? 'block' : 'hidden'
                                        }`}></span>
                                </div>
                                <p className='text-neutral-950 font-medium text-base mxs:text-xs'>{option.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className='flex items-center justify-between mxs:flex-col mxs:items-start gap-2 mt-6 mxs:mt-3'>
                        <div className='mxs:w-full'>
                            <Button variant='Darkgray' className='mxs:w-full'><span className='w-6 h-6 rotate-180'><IconAngleRight /></span>Previous</Button>
                        </div>
                        <Button className='mxs:w-full'>Next Question <span className='w-6 h-6'><IconAngleRight /></span></Button>
                    </div>
                </div>
            </div>
        </>
  )
}

export default AssessmentQuiz
