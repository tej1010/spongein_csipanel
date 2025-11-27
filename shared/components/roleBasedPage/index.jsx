'use client'
import React from 'react'
import PropTypes from 'prop-types'
import Home from '@/shared/components/home'
import ParentDashboard from '@/shared/components/parent/parentDashboard'
import { useAuth } from '@/shared/context/auth-context'
import SEOLayout from '@/shared/components/layout'
import { PageLoader } from '@/shared/ui/loaders'
import SchoolDashboard from '../schoolAdmin/schoolDashboard'

function RoleBasedPage({ bannerData, featuredGradeList, featureSubjectList, seoData }) {
  const { userRole, isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <PageLoader />
  }

  // Handle unauthenticated users
  if (!isAuthenticated) {
    return (
        <SEOLayout data={seoData || {}}>
          <Home
            bannerData={bannerData}
            featuredGradeList={featuredGradeList}
            featureSubjectList={featureSubjectList}
          />
        </SEOLayout>
    )
  }

  // Role-based rendering
  switch (userRole) {
    case 'parent':
      return (
          <ParentDashboard />
      )
    case 'teacher':
      return (
          <SchoolDashboard />
      )
    case 'student':
      return (
          <SEOLayout data={seoData || {}}>
            <Home
              bannerData={bannerData}
              featuredGradeList={featuredGradeList}
              featureSubjectList={featureSubjectList}
            />
          </SEOLayout>
      )
  }
}

RoleBasedPage.propTypes = {
  bannerData: PropTypes.array,
  featuredGradeList: PropTypes.array,
  featureSubjectList: PropTypes.array,
  seoData: PropTypes.object
}

export default RoleBasedPage
