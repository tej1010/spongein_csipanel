import React from 'react'
import AssessmentQuiz from './assessmentQuiz'
import Breadcrumb from '@/shared/ui/breadcrumb'
// import AssessmentResult from './assessmentResult'
// import AssessmentAnswers from './assessmentAnswers'

function Assessment() {
  return (
        <>
            <div className=' container py-6 mxs:py-4'>
                <Breadcrumb items={[
                  { label: 'Explore', href: '/' },
                  { label: 'Grade 8', href: '#' },
                  { label: 'Accounting', href: '#' },
                  { label: 'Season 1', href: '#' },
                  { label: 'Assessment', href: '#' }
                ]} />
            </div>
            <AssessmentQuiz />
            {/* <AssessmentResult/> */}
            {/* <AssessmentAnswers/> */}
        </>
  )
}
export default Assessment
