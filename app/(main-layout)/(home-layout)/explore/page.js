import { getBannerList, getExploreList, getFeatureSubjectList } from '@/api/courses'
import Explore from '@/shared/components/explore'
import React from 'react'

export const dynamic = 'force-dynamic'
async function Page() {
  let exploreList = []
  let bannerData = []
  let featureSubjectList = []
  try {
    exploreList = await getExploreList()
    bannerData = await getBannerList({ key: 'explore' })
    const initialPayload = {
      bFeature: true,
      status: 'active',
      isFullResponse: true
    }
    featureSubjectList = await getFeatureSubjectList(initialPayload)
  } catch (error) {
  }
  return (
    <>
      <Explore bannerData={bannerData} exploreList={exploreList} featureSubjectList={featureSubjectList} />
    </>
  )
}

export default Page
