import { getBannerList, getFeatureGradeList, getFeatureSubjectList } from '@/api/courses'
import RoleBasedPage from '@/shared/components/roleBasedPage'
import { getCurrentPageSeo } from '@/shared/lib/getPageSeo'
import React from 'react'

export const dynamic = 'force-dynamic'

async function Page() {
  async function getSeoData() {
    try {
      const seoData = await getCurrentPageSeo()
      return seoData?.items?.[0] || {}
    } catch (error) {
      return {}
    }
  }
  const seoData = await getSeoData()
  const initialPayload = {
    bFeature: true,
    status: 'active',
    isFullResponse: true
  }
  const [bannerdata, featuredGradeList, featureSubjectList] = await Promise.all([getBannerList({ key: 'home' }), getFeatureGradeList(initialPayload), getFeatureSubjectList(initialPayload)])

  return (
    <RoleBasedPage
      bannerData={bannerdata}
      featuredGradeList={featuredGradeList}
      featureSubjectList={featureSubjectList}
      seoData={seoData}
    />
  )
}

export default Page
