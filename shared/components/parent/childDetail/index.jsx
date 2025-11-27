"use client"
import React, { useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getParentChildren } from '@/api/parent'
import Breadcrumb from '@/shared/ui/breadcrumb'
import MyImage from '@/shared/ui/myImage'
import Profile from '@/assets/images/no-profile.svg'
import IconEmail from '@/shared/icon/email'
import IconOutlineClock from '@/shared/icon/outlineClock'
import IconDate from '@/shared/icon/date'
import IconProfileUser from '@/shared/icon/profileuser'
import IconPhone from '@/shared/icon/phone'
import ParentCourseCard from './parentCourseCard'
import RecentActivity from './recentActivity'
import AITutorSessions from './aITutorSessions'
import BadgesAchievements from './badgesAchievements'
import RecentVideos from './recentVideos'
import PropTypes from 'prop-types'
import { convertWatchTimeToHours, getImageUrl } from '@/shared/utils'
import { getSchoolStudents } from '@/api/school'
import { PageLoader } from '@/shared/ui/loaders'
import { SUBSCRIPTION_TYPE_LABELS } from '@/shared/constant'
import Slider from 'react-slick'
import IconEdit from '@/shared/icon/edit'
import IconCamera from '@/shared/icon/camera'
import Button from '@/shared/ui/button'
import EditStudentInfo from './edit'
import { showToaster } from '@/shared/components/toaster/helper'
import { useAuth } from '@/shared/context/auth-context'

function ChildDetail({ childId, eRole = 'parent' }) {
  const { userRole } = useAuth()
  const isTeacher = eRole === 'teacher' || userRole === 'teacher'
  const [isEdit, setIsEdit] = useState(false)
  const [profileImg, setProfileImg] = useState(null)
  const [sImage, setsImage] = useState('')
  const fileInputRef = useRef(null)

  const { data: childrenData, isLoading } = useQuery({
    queryKey: [isTeacher ? 'schoolStudentDetail' : 'parentChildren', childId],
    queryFn: async () => {
      if (isTeacher) {
        const res = await getSchoolStudents({ childId })
        return res?.data?.data?.results || []
      }
      return await getParentChildren({ childId })
    },
    enabled: !!childId
  })

  const childData = childrenData?.[0] || null

  useEffect(() => {
    if (childData) {
      setsImage(childData?.sImage)
      setProfileImg(childData?.sImage)
    }
  }, [childData])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      showToaster({ msg: 'Image size should be less then 5 MB', eType: 'e' })
      return
    }
    setsImage(file)
    if (file && typeof window !== 'undefined' && window.FileReader) {
      const reader = new window.FileReader()
      reader.onload = (ev) => {
        setProfileImg(ev.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCameraClick = () => {
    fileInputRef.current.click()
  }

  if (isLoading) {
    return <div><PageLoader /></div>
  }
  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: false,
    autoplaySpeed: 7000,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3.3, slidesToScroll: 1 } },
      { breakpoint: 991, settings: { slidesToShow: 2.3, slidesToScroll: 1 } },
      { breakpoint: 575, settings: { slidesToShow: 1.3, slidesToScroll: 1 } }
    ]
  }

  const subscriptionType = SUBSCRIPTION_TYPE_LABELS[childData?.iSubscriptionId?.eType] || 'Freemium'
  const isPremium = childData?.iSubscriptionId?.eType === 'P'
  const badgeClass = isPremium ? 'bg-sky text-white' : 'bg-neutral-200 text-neutral-950'

  const transformedChildData = {
    name: childData?.sName || 'Unknown',
    status: childData?.eStatus || 'Active',
    plan: subscriptionType,
    stats: [
      { label: 'Overall Progress', value: childData?.nProgress || '0%' },
      { label: 'Hours Spent', value: childData?.nTotalWatchTime ? `${convertWatchTimeToHours(childData.nTotalWatchTime)}h` : '0h' },
      { label: 'Badges Earned', value: childData?.nBadgesEarned || '0' },
      { label: 'Day Streak', value: childData?.oStreak?.nCurrent || '0' }
    ],
    details: [
      { icon: IconEmail, text: childData?.sEmail || 'No email', className: 'lowercase' },
      { icon: IconProfileUser, text: `Grade ${childData?.iGradeId?.sName || 'Grade not found'} • Age ${childData?.oUserDetails?.nAge || 'Unknown'}` },
      { icon: IconDate, text: `Joined ${new Date(childData?.dCreatedAt).toLocaleDateString() || 'Unknown'}` },
      { icon: IconPhone, text: childData?.sPhone || 'No phone' },
      { icon: IconOutlineClock, text: `Last login: ${childData?.dLastSeen ? new Date(childData.dLastSeen).toLocaleDateString() : '-'}` }
    ]
  }

  return (
    <div className='py-12 mxs:py-8'>
      <div className='container capitalize'>
        <Breadcrumb items={[
          { label: isTeacher ? 'Students' : 'Dashboard', href: isTeacher ? '/students' : '/' },
          { label: transformedChildData.name, href: '#' }
        ]} />
        <div className='py-6 px-8 mxs:p-4 rounded-xl bg-neutral-80 mt-6 mxs:mt-4'>
          {isEdit ? (
            <>
              <div className='flex items-center justify-between gap-4'>
                <h6 className='text-xl/[30px] mxs:text-lg text-white font-semibold'>Edit Student Information</h6>
              </div>
              <div className='relative mt-6 mxs:mt-4 w-fit'>
                <MyImage
                  width={98}
                  height={98}
                  src={profileImg ? profileImg.startsWith('data:') ? profileImg : getImageUrl(profileImg) : Profile}
                  className='w-[98px] h-[98px] mxs:w-20 mxs:h-20 object-cover rounded-full'
                  alt='Profile Image'
                />
                <button
                  type="button"
                  className='text-neutral-950 w-6 h-6 bg-primary rounded-full flex items-center justify-center absolute right-0 bottom-0 p-[5px]'
                  onClick={handleCameraClick}
                >
                  <IconCamera />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                />
              </div>
              <EditStudentInfo
                handleBackClick={() => setIsEdit(false)}
                userdata={childData}
                setIsEdit={setIsEdit}
                profileImg={profileImg}
                sImage={sImage}
                setProfileImg={setProfileImg}
                eRole={eRole}
                childId={childData?._id || childId}
              />
            </>
          ) : (
            <>
              <div className='flex items-center mxsm:flex-col mxsm:items-start justify-between gap-5 mxsm:gap-5'>
                <div className='flex items-center gap-4'>
                  <MyImage width={64} height={64} src={getImageUrl(childData?.sImage) || Profile} alt={transformedChildData.name} className='w-16 h-16 mxs:w-10 mxs:h-10 object-cover rounded-full flex-shrink-0' />
                  <div>
                    <div className='flex items-center gap-8'>
                      <h6 className='text-2xl mxs:text-base font-bold text-white'>{transformedChildData.name}</h6>
                      <Button variant='sky' className='font-semibold !text-sm !px-3 !py-[6px]' onClick={() => setIsEdit(true)}>
                        <span className='w-3.5 h-3.5'><IconEdit /></span>Edit
                      </Button>
                    </div>
                    <div className='flex items-center mt-2 gap-2'>
                      <span className='py-0.5 px-2 text-xs mxs:text-[10px]/[14px] font-medium bg-primary text-neutral-950 rounded-[20px]'>{transformedChildData.status}</span>
                      <span className={`py-0.5 px-2 text-xs mxs:text-[10px]/[14px] font-medium ${badgeClass} rounded-[20px]`}>{transformedChildData.plan}</span>
                    </div>
                  </div>
                </div>
                <div className='flex items-center sm:flex-wrap mxs:grid-cols-2 mxs:grid gap-10 mxs:gap-4 text-center mxs:w-full'>
                  {transformedChildData.stats.map((stat, index) => (
                    <div key={index}>
                      <p className='text-xl mxs:text-base font-bold text-neutral-950'>{stat.value}</p>
                      <p className='text-sm mxs:text-xs text-neutral-950 mt-1'>{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className='grid grid-cols-3 mxsm:grid-cols-2 mxs:grid-cols-1 gap-x-10 gap-y-4 mt-8 mxs:mt-5'>
                {transformedChildData.details.map((detail, index) => (
                  <div key={index} className='flex items-center gap-2'>
                    <span className='w-5 h-5 rounded-full flex-shrink-0 text-neutral-600'>
                      <detail.icon />
                    </span>
                    <p className={`text-white text-sm mxs:text-xs ${detail.className}`}>{detail.text}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        {childData?.activeSubjects && childData.activeSubjects.length > 0 && (
          <div className='mt-7 mxs:mt-5'>
            <h6 className='text-lg mxs:text-base font-medium text-white'>Active Courses ({childData.activeSubjects.length})</h6>
            {childData.activeSubjects.length > 4 ? (
              <div className='slider-featured mt-4'>
                <Slider {...sliderSettings}>
                  {childData.activeSubjects.map((course, index) => (
                    <div key={course._id || index} className='px-3 mxs:px-2'>
                      <ParentCourseCard course={course} eRole={eRole} />
                    </div>
                  ))}
                </Slider>
              </div>
            ) : (
              <div className='grid grid-cols-4 mxsm:flex mxsm:flex-nowrap mxsm:overflow-x-auto mxs:-mr-3 mxs:pr-3 mt-4 gap-6 mxs:gap-4'>
                {childData.activeSubjects.map((course, index) => (
                  <ParentCourseCard key={course._id || index} course={course} eRole={eRole} />
                ))}
              </div>
            )}
          </div>
        )}
        {childData?.completedSubjects && childData.completedSubjects.length > 0 && (
          <div className='mt-7 mxs:mt-5'>
            <h6 className='text-lg mxs:text-base font-medium text-white'>Completed Courses ({childData.completedSubjects.length})</h6>
            {childData.completedSubjects.length > 4 ? (
              <div className='slider-featured mt-4'>
                <Slider {...sliderSettings}>
                  {childData.completedSubjects.map((course, index) => (
                    <div key={course._id || index} className='px-3 mxs:px-2'>
                      <ParentCourseCard course={course} eRole={eRole} />
                    </div>
                  ))}
                </Slider>
              </div>
            ) : (
              <div className='grid grid-cols-4 mxsm:flex mxsm:flex-nowrap mxsm:overflow-x-auto mxs:-mr-3 mxs:pr-3 mt-4 gap-6 mxs:gap-4'>
                {childData.completedSubjects.map((course, index) => (
                  <ParentCourseCard key={course._id || index} course={course} eRole={eRole} />
                ))}
              </div>
            )}
          </div>
        )}
        {(isTeacher || eRole === 'parent') && (
          <>
            <RecentActivity childId={childId} eRole={eRole} />
            <div className='grid grid-cols-2 mxsm:grid-cols-1 gap-6 mxs:gap-4 mt-7 mxs:mt-5'>
              <AITutorSessions childId={childId} eRole={eRole} />
              <BadgesAchievements eRole={eRole} />
            </div>
            <RecentVideos childId={childId} eRole={eRole} />
          </>
        )}
      </div>
    </div>
  )
}

ChildDetail.propTypes = {
  childId: PropTypes.string,
  eRole: PropTypes.string
}

export default ChildDetail
