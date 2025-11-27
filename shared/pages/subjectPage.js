import { getCourseList, getGradById, getSubjectById } from '@/api/courses'
import NotFoundPage from '@/app/not-found'
import CourseDetail from '@/shared/components/courseDetail'
import SEOLayout from '@/shared/components/layout'
import { getCurrentPageSeo } from '@/shared/lib/getPageSeo'
import React from 'react'
import propTypes from 'prop-types'

/**
 * Shared page component for subject/course routes
 * Can be used by both [grad]/[subject] and explore/[grad]/[...slug] routes
 * @param {Object} options - Options object
 * @param {boolean} options.includeCourseList - Whether to fetch and include course list (default: true for [grad]/[subject], false for explore/[grad]/[...slug])
 */
export default async function SubjectPage({ options = { includeCourseList: true } }) {
  try {
    const seoData = await getCurrentPageSeo()
    const gradDetails = await getGradById(seoData?.populatedRecord?.iGradeId)
    const subjectDetails = await getSubjectById(seoData?.iId)

    let courseDetails = null
    if (options.includeCourseList) {
      courseDetails = await getCourseList({
        subjectId: seoData?.iId,
        gradeId: seoData?.populatedRecord?.iGradeId
      })
    }

    return (
      <SEOLayout data={seoData}>
        <CourseDetail
          courseDetails={courseDetails?.data?.data}
          gradDetails={gradDetails?.data?.data}
          subjectDetails={subjectDetails?.data?.data}
        />
      </SEOLayout>
    )
  } catch (error) {
    return <NotFoundPage/>
  }
}

SubjectPage.propTypes = {
  options: propTypes.shape({
    includeCourseList: propTypes.bool
  })
}
