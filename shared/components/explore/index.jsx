import React from 'react'
import ExploreBanner from './exporeBanner'
import FeaturedSeries from './featuredSeries'
import DiscoverCategory from './discoverCategory'
import CoursesGade from '../courseGrade'
import PropTypes from 'prop-types'
import NoData from '@/shared/ui/noData'

function Explore({ exploreList, bannerData, featureSubjectList }) {
  return (
        <div className='py-11 mxs:py-7'>
            <div className='container'>
              <ExploreBanner bannerData={bannerData} />
              <FeaturedSeries featureSubjectList={featureSubjectList}/>
              <DiscoverCategory />
              {exploreList.length > 0 && (
                <>
                  <h2 className='text-xl mxs:text-sm font-bold text-neutral-950 mt-8 mxs:mt-5 mb-5'>Courses by Grade</h2>
                  { exploreList?.length > 0 ? exploreList?.map((grade) => (
                    <CoursesGade
                      key={grade._id}
                      grade={grade}
                      exploreList={grade.subjects}
                    />
                  )) : <NoData message='No Grades Found' />}
                </>
              )}
            </div>
        </div>
  )
}

export default Explore

Explore.propTypes = {
  exploreList: PropTypes.array,
  bannerData: PropTypes.array,
  featureSubjectList: PropTypes.array
}
