import NotFoundPage from '@/app/not-found'
import SEOLayout from '@/shared/components/layout'
import VideoDetail from '@/shared/components/videoDetail'
import { getCurrentPageSeo } from '@/shared/lib/getPageSeo'
import React from 'react'

async function Page() {
  try {
    const seoData = await getCurrentPageSeo()
    return (
      <SEOLayout data={seoData}>
        <VideoDetail videoId={seoData?.iId} />
      </SEOLayout>
    )
  } catch (error) {
    return <NotFoundPage />
  }
}

export default Page
