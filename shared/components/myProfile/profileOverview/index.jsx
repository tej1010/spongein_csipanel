'use client'
import React, { useEffect, useRef, useState } from 'react'
import IconEdit from '@/shared/icon/edit'
import Button from '@/shared/ui/button'
import MyImage from '@/shared/ui/myImage'
import NoProfile from '@/assets/images/no-profile.svg'
import IconCamera from '@/shared/icon/camera'
import ViewProfile from './viewProfile'
import EditProfile from './editProfile'
import CardProfile from '@/shared/ui/cardProfile'
import propTypes from 'prop-types'
import { showToaster } from '../../toaster/helper'
import { getImageUrl } from '@/shared/utils'

function ProfileOverview({ userData }) {
  const [profileImg, setProfileImg] = useState(null)
  const [sImage, setsImage] = useState('')
  const [isEdit, setIsEdit] = useState(false)

  const fileInputRef = useRef(null)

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
  useEffect(() => {
    if (userData) {
      setsImage(userData?.user?.sImage)
      setProfileImg(userData?.user?.sImage)
    }
  }, [userData])

  const handleCameraClick = () => {
    fileInputRef.current.click()
  }

  const handleEditClick = () => {
    setIsEdit(true)
  }

  const handleBackClick = () => {
    setIsEdit(false)
  }

  return (
    <CardProfile>
      <div className='flex items-center justify-between gap-4'>
        <h6 className='text-xl/[30px] mxs:text-lg text-white font-semibold'>Profile Overview</h6>
        {!isEdit && (
          <Button variant='sky' className='font-semibold !text-sm !px-3 !py-2' onClick={handleEditClick}>
            <span className='w-3.5 h-3.5'><IconEdit /></span>Edit Profile
          </Button>
        )}
      </div>
      <div className='relative mt-6 mxs:mt-4 w-fit'>
        <MyImage
          width={98}
          height={98}
          src={profileImg ? profileImg.startsWith('data:') ? profileImg : getImageUrl(profileImg) : NoProfile}
          className='w-[98px] h-[98px] mxs:w-16 mxs:h-16 object-cover rounded-full'
          alt={userData?.user?.sName || ''}
        />
        {isEdit && (
          <button
            type="button"
            className='text-neutral-950 w-6 h-6 mxs:w-5 mxs:h-5 bg-primary rounded-full flex items-center justify-center absolute right-0 bottom-0 p-[5px]'
            onClick={handleCameraClick}
          >
            <IconCamera />
          </button>
        )}
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          accept="image/png,image/jpeg,image/webp"
          onChange={handleImageChange}
        />
      </div>
      {!isEdit ? (
        <ViewProfile />
      ) : (
        <EditProfile setProfileImg={setProfileImg} handleBackClick={handleBackClick} ref={fileInputRef} sImage={sImage} profileImg={profileImg} setIsEdit={setIsEdit} userdata={userData?.user} />
      )}
    </CardProfile>
  )
}

export default ProfileOverview

ProfileOverview.propTypes = {
  userData: propTypes.object
}
