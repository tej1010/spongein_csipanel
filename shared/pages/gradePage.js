import React from 'react'
import Subject from '@/shared/components/subjectPage'
import propTypes from 'prop-types'
import { getFeatureSubjectList, getGradById } from '@/api/courses'
import SEOLayout from '@/shared/components/layout'
import { getCurrentPageSeo } from '@/shared/lib/getPageSeo'
import NotFoundPage from '@/app/not-found'

/**
 * Shared page component for grade routes
 * Can be used by both [grad] and explore/[grad] routes
 * @param {Object} params - Route parameters
 * @param {Object} options - Options object
 * @param {string} options.paramKey - API parameter key ('gradeId' for [grad] route, 'iGradeId' for explore/[grad] route)
 */
export default async function GradePage({ params, options = { paramKey: 'gradeId' } }) {
  try {
    const seoData = await getCurrentPageSeo()
    const [data, grad] = await Promise.all([
      getFeatureSubjectList({ gradeId: seoData?.iId }),
      getGradById(seoData?.iId)
    ])
    return (
      <SEOLayout data={seoData}>
        <Subject pageParams={params} data={data} grad={grad?.data?.data}/>
      </SEOLayout>
    )
  } catch (error) {
    return <NotFoundPage/>
  }
}

GradePage.propTypes = {
  params: propTypes.object,
  options: propTypes.shape({
    paramKey: propTypes.string
  })
}
