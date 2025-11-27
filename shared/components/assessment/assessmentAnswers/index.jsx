import IconArrowRight from '@/shared/icon/arrowRight'
import IconClose from '@/shared/icon/close'
import IconExplanation from '@/shared/icon/explanation'
import IconSucess from '@/shared/icon/sucess'
import Button from '@/shared/ui/button'
import React from 'react'

function AssessmentAnswers() {
  return (
    <div className='container pb-6'>
      <div className='p-8 bg-neutral-50 border border-neutral-200 rounded-xl mxs:p-4'>
        <div className='flex mxs:flex-col mxs:items-start items-center justify-between gap-4 mxs:gap-2'>
          <div>
            <h6 className='text-2xl mxs:text-lg text-white'>Quiz Review</h6>
            <p className='mt-3 mxs:mt-1.5 text-base mxs:text-xs text-neutral-800'>Financial Statements & Accounting Principles</p>
          </div>
          <Button variant='Darkgray'><span className='w-6 h-6 rotate-180'><IconArrowRight /></span>Back to Results</Button>
        </div>
        <div className='mt-5 p-6 mxs:p-4 bg-neutral-0 rounded-xl flex items-center justify-between gap-5'>
          <div className='text-center'>
            <p className='text-2xl mxs:text-lg font-semibold text-primary'>08/10</p>
            <p className='text-base mxs:text-xs text-neutral-700 mt-1'>Score</p>
          </div>
          <p className='text-base mxs:text-sm text-neutral-950'><span className='inline-block bg-green w-3 h-3 rounded-full mr-2'></span>Passed</p>
        </div>
      </div>
      <div className='bg-neutral-50 border border-neutral-200 rounded-xl mt-5'>
        <div className='flex mxs:flex-col mxs:items-start items-center justify-between gap-5 mxs:gap-3 p-8 border-b border-neutral-200 mxs:p-4'>
          <div>
            <p className='text-lg mxs:text-sm text-neutral-950'>Question 1 of 10</p>
            <p className='text-neutral-800 text-lg mxs:text-sm mt-3 mxs:mt-1.5'>What is the fundamental accounting equation that forms the basis of all financial statements?</p>
          </div>
          <div className='flex items-center gap-1 py-1.5 px-4 text-sm bg-green/10 text-green rounded-2xl'>
            <span className='w-4 h-4 block'><IconSucess /></span>
            Correct
          </div>
        </div>
        <div className='p-8 mxs:p-4'>
          <div className='space-y-3.5'>
            <div className={`px-4 py-3 flex items-center gap-3 border border-transparent rounded-lg bg-neutral-100 `} >
              <div className={`w-5 h-5 border-2 border-neutral-300 rounded-full flex items-center justify-center flex-shrink-0`}> </div>
              <p className='text-neutral-950 font-medium text-base mxs:text-xs inline-flex items-center flex-wrap gap-3'>Generic content that will appear in a box</p>
            </div>
            <div className={`px-4 py-3 flex items-center gap-3 border border-transparent rounded-lg bg-neutral-100 `} >
              <div className={`w-5 h-5 border-2 border-neutral-300 rounded-full flex items-center justify-center flex-shrink-0`}> </div>
              <p className='text-neutral-950 font-medium text-base mxs:text-xs inline-flex items-center flex-wrap gap-3'>Generic content that will appear in a box</p>
            </div>
            <div className={`px-4 py-3 flex items-center gap-3 border border-green rounded-lg bg-green/10 `} >
              <div className={`w-5 h-5 bg-green text-black rounded-full flex items-center justify-center flex-shrink-0 p-1`}>{<IconSucess />} </div>
              <p className='text-neutral-950 font-medium text-base mxs:text-xs inline-flex items-center flex-wrap gap-3'>Generic content that will appear in a box</p>
            </div>
            <div className={`px-4 py-3 flex items-center gap-3 border border-primary rounded-lg bg-primary/10 `} >
              <div className={`w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0 p-1 text-white`}>{<IconClose />} </div>
              <p className='text-neutral-950 font-medium text-base mxs:text-xs inline-flex items-center flex-wrap gap-3'>Generic content that will appear in a box</p>
            </div>
          </div>
          <div className='flex items-start p-5 mxs:p-4 mt-6 mxs:mt-3.5 rounded-xl bg-neutral-80 gap-3 border-l-2 border-green'>
            <span className='w-4 h-4 text-green block flex-shrink-0'><IconExplanation /></span>
            <div>
              <p className='text-neutral-950 text-base mxs:text-sm'>Explanation</p>
              <p className='text-sm mxs:text-xs text-neutral-600 mt-2'>The fundamental accounting equation (Assets = Liabilities + Equity) is the foundation of double-entry bookkeeping and ensures that a company&rsquo;s balance sheet always balances. This equation shows that everything a company owns (assets) is financed by either debt (liabilities) or owner investment (equity).</p>
            </div>
          </div>
        </div>
      </div>
      <div className='bg-neutral-50 border border-neutral-200 rounded-xl mt-5'>
        <div className='flex mxs:flex-col mxs:items-start items-center justify-between gap-5 mxs:gap-3 p-8 border-b border-neutral-200 mxs:p-4'>
          <div>
            <p className='text-lg mxs:text-sm text-neutral-950'>Question 2 of 10</p>
            <p className='text-neutral-800 text-lg mxs:text-sm mt-3 mxs:mt-1.5'>What is the fundamental accounting equation that forms the basis of all financial statements?</p>
          </div>
          <div className='flex items-center gap-1 py-1.5 px-4 text-sm bg-primary/10 text-primary rounded-2xl'>
            <span className='w-4 h-4 block'><IconClose /></span>
            Incorrect
          </div>
        </div>
        <div className='p-8 mxs:p-4'>
          <div className='space-y-3.5'>
            <div className={`px-4 py-3 flex items-center gap-3 border border-transparent rounded-lg bg-neutral-100 `} >
              <div className={`w-5 h-5 border-2 border-neutral-300 rounded-full flex items-center justify-center flex-shrink-0`}> </div>
              <p className='text-neutral-950 font-medium text-base mxs:text-xs inline-flex items-center flex-wrap gap-3'>Generic content that will appear in a box</p>
            </div>
            <div className={`px-4 py-3 flex items-center gap-3 border border-transparent rounded-lg bg-neutral-100 `} >
              <div className={`w-5 h-5 border-2 border-neutral-300 rounded-full flex items-center justify-center flex-shrink-0`}> </div>
              <p className='text-neutral-950 font-medium text-base mxs:text-xs inline-flex items-center flex-wrap gap-3'>Generic content that will appear in a box</p>
            </div>
            <div className={`px-4 py-3 flex items-center gap-3 border border-green rounded-lg bg-green/10 `} >
              <div className={`w-5 h-5 bg-green text-black rounded-full flex items-center justify-center flex-shrink-0 p-1`}>{<IconSucess />} </div>
              <p className='text-neutral-950 font-medium text-base mxs:text-xs inline-flex items-center flex-wrap gap-3'>Generic content that will appear in a box
                <span className='flex items-center gap-1 text-sm  text-green rounded-2xl'>
                  <span className='w-4 h-4 block'><IconSucess /></span> Correct
                </span>
                </p>
            </div>
            <div className={`px-4 py-3 flex items-center gap-3 border border-primary rounded-lg bg-primary/10 `} >
              <div className={`w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0 p-1 text-white`}>{<IconClose />} </div>
              <p className='text-neutral-950 font-medium text-base mxs:text-xs inline-flex items-center flex-wrap gap-3'>Generic content that will appear in a box
                <span className='flex items-center gap-1 text-sm  text-primary rounded-2xl'>
                  <span className='w-4 h-4 block'><IconClose /></span> Incorrect
                </span>
              </p>
            </div>
          </div>
          <div className='flex items-start p-5 mxs:p-4 mt-6 mxs:mt-3.5 rounded-xl bg-neutral-80 gap-3 border-l-2 border-primary'>
            <span className='w-4 h-4 text-primary block flex-shrink-0'><IconExplanation /></span>
            <div>
              <p className='text-neutral-950 text-base mxs:text-sm'>Explanation</p>
              <p className='text-sm mxs:text-xs text-neutral-600 mt-2'>The fundamental accounting equation (Assets = Liabilities + Equity) is the foundation of double-entry bookkeeping and ensures that a company&rsquo;s balance sheet always balances. This equation shows that everything a company owns (assets) is financed by either debt (liabilities) or owner investment (equity).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AssessmentAnswers
