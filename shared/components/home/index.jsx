'use client'
import React from 'react'
import PropTypes from 'prop-types'
import WelcomeSection from './welcomeSection'
import BannerSection from './bannerSection'
import MeetAITutor from './meetAITutor'
import LearningLibrary from './learningLibrary'
import FeaturedCourses from './featuredCourses'
// import ExpertTeachers from './expertTeachers'
import GradeSection from './gradeSection'
// import Liveclasses from './liveClasses'
import WeeklyProgress from './weeklyProgress'
import ContinueLearning from './continueLearning'
import { useAuth } from '@/shared/context/auth-context'
import NoData from '@/shared/ui/noData'
import { useQuery } from '@tanstack/react-query'
import { getWatchHistory } from '@/api/user'

function Home({ bannerData, featuredGradeList, featureSubjectList }) {
  const { isAuthenticated } = useAuth()
  const { data: continueLearningList } = useQuery({
    queryKey: ['continueLearningHome', 'pending'],
    queryFn: () => getWatchHistory({ start: 0, limit: 3, watchStatus: 'pending' }),
    enabled: !!isAuthenticated,
    staleTime: 0

  })
  return (
    <section className='pt-11 pb-[58px] mxs:pt-4 mxs:pb-7'>
      <div className='container'>
        <WelcomeSection />
        <BannerSection bannerData={bannerData} />
        {isAuthenticated && continueLearningList?.data?.results?.length > 0 && <ContinueLearning data={continueLearningList?.data?.results} />}
        <div className='grid grid-cols-12 gap-6 mxs:gap-5 py-9 mxs:py-5'>
          <div className='col-span-4 mxs:col-span-12'>
            <MeetAITutor />
          </div>
          <div className='col-span-8 mxs:col-span-12'>
           {<LearningLibrary />}
          </div>
        </div>
        {isAuthenticated && <WeeklyProgress />}
        <FeaturedCourses featureSubjectList={featureSubjectList} />
        {/* <ExpertTeachers /> */}
        {featuredGradeList?.results?.length > 0 ? featuredGradeList?.results?.map((item) => (
          <GradeSection key={item?._id} gradId={item} data={item?.subjects} title={item?.sName} />
        )) : <NoData message='No Grades Found' />}
        {/* <Liveclasses/> */}
      </div>
    </section>
  )
}

export default Home
Home.propTypes = {
  bannerData: PropTypes.array,
  featuredGradeList: PropTypes.array,
  featureSubjectList: PropTypes.array
}
