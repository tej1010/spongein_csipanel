'use client'
import React, { useCallback } from 'react'
import Button from '@/shared/ui/button'
import PropTypes from 'prop-types'
import CustomSelect from '@/shared/ui/select'
import Input from '@/shared/ui/input'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getGradList } from '@/api/user'
import { updateSchoolStudent } from '@/api/school'
import { updateParentChild } from '@/api/parent'
import { useUserData } from '@/shared/hooks/useUserData'
import { showToaster } from '@/shared/components/toaster/helper'
import useUpload from '@/shared/hooks/useUpload'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'

function EditStudentInfo({ handleBackClick, userdata, profileImg, sImage, setIsEdit, setProfileImg, eRole, childId }) {
  const { userData } = useUserData()
  const { upload, isLoading: isUploading } = useUpload()
  const queryClient = useQueryClient()
  const isParent = eRole ? eRole === 'parent' : userData?.user?.eRole === 'parent'
  const isTeacher = eRole ? eRole === 'teacher' : userData?.user?.eRole === 'teacher'

  const {
    data: gradList,
    onScrollBottom: handleMenuScrollToBottom,
    onSearch: handleSearch,
    isFetchingNextPage,
    isFetching
  } = useGenericInfiniteQuery({
    queryKey: 'gradList',
    queryFn: ({ start, limit, search }) => getGradList({ start, limit, search }),
    basePayload: {},
    limit: 10,
    getList: (page) => page?.data?.data?.results || [],
    getTotal: (page) => page?.data?.data?.total || 0,
    searchEnabled: true,
    enabled: true
  })

  const handleInputChange = useCallback((val) => {
    handleSearch(val)
  }, [handleSearch])

  const { control, handleSubmit, register, formState: { errors } } = useForm({
    defaultValues: {
      sName: userdata?.sName || '',
      sPhone: userdata?.sPhone || '',
      sEmail: userdata?.sEmail || '',
      sSchool: userdata?.sSchool || '',
      sGrade: userdata?.iGradeId ? { sName: userdata?.iGradeId?.sName, _id: userdata?.iGradeId?._id } : null,
      nAge: userdata?.oUserDetails?.nAge || userdata?.nAge || ''
    }
  })

  const { mutate, isPending } = useMutation({
    queryKey: ['UpdateStudentInfo'],
    mutationFn: (data) => {
      if (isTeacher && childId) {
        return updateSchoolStudent(childId, data)
      }
      if (isParent && childId) {
        return updateParentChild(childId, data)
      }
      throw new Error('Invalid role or missing childId')
    },
    onSuccess: (res) => {
      showToaster({ msg: res?.data?.message, eType: 's' })
      // Invalidate queries to refresh the data
      if (isTeacher) {
        queryClient.invalidateQueries({ queryKey: ['schoolStudentDetail', childId] })
      } else if (isParent) {
        queryClient.invalidateQueries({ queryKey: ['parentChildren', childId] })
      }
      setIsEdit(false)
      setProfileImg(null)
    },
    onError: (error) => {
      showToaster({
        msg: error?.response?.data?.message || 'Failed to update student information',
        eType: 'e'
      })
    }
  })

  const onSubmit = async (data) => {
    let uploadedImageUrl = profileImg
    if (sImage instanceof File) {
      uploadedImageUrl = await upload(sImage, {
        sFileName: sImage.name,
        sPath: 'profile/',
        sContentType: sImage.type
      })
    }

    const payload = {
      sName: data?.sName,
      sPhone: data?.sPhone,
      sEmail: data?.sEmail,
      sImage: uploadedImageUrl
    }

    if (isTeacher) {
      payload.iGradeId = data?.sGrade?._id || data?.sGrade?.value
      payload.nAge = data?.nAge
    } else if (isParent) {
      payload.iGradeId = data?.sGrade?._id
      payload.nAge = data?.nAge
      payload.sSchool = data?.sSchool
    } else {
      payload.sSchool = data?.sSchool
      payload.iGradeId = data?.sGrade?._id
      payload.nAge = data?.nAge
    }
    mutate(payload)
  }

  return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className='grid grid-cols-2 mxs:grid-cols-1 gap-5 mxs:gap-3.4 mt-7 mxs:mt-5'>
                <Input
                    {...register("sName", { required: 'Full Name is required' })}
                    label="Full Name"
                    type="text"
                    placeholder="Enter full name"
                    error={errors?.sName}
                />

                <div>
                    <Input
                        {...register("sEmail")}
                        label="Email Address"
                        type="email"
                        placeholder="Enter email address"
                        error={errors?.sEmail}
                    />
                </div>

                <CustomSelect
                    name="sGrade"
                    control={control}
                    rules={{ required: 'Grade is required' }}
                    customLabel="Grade"
                    placeholder="Choose Grade"
                    options={gradList}
                    getOptionLabel={(option) => option?.sName}
                    getOptionValue={(option) => option?._id}
                    onInputChange={handleInputChange}
                    onMenuScrollToBottom={handleMenuScrollToBottom}
                    isLoading={isFetching || isFetchingNextPage}
                    storeCompleteObject={true}
                    isClearable
                />

                <Input
                    {...register("nAge", {
                      required: "Age is required",
                      min: {
                        value: 1,
                        message: "Age must be at least 1"
                      },
                      max: {
                        value: 100,
                        message: "Age must be less than 100"
                      },
                      pattern: {
                        value: /^\d+$/,
                        message: "Age must be a number"
                      }
                    })}
                    label="Age"
                    type="number"
                    placeholder="Enter age"
                    error={errors?.nAge}
                />

                <Input
                    {...register("sPhone", {
                      required: "Phone Number is required",
                      pattern: {
                        value: /^\+?\d{10}$/,
                        message: "Enter a valid phone number (10 digits)"
                      }
                    })}
                    label="Phone Number"
                    type="tel"
                    placeholder="Enter phone number"
                    maxLength={10}
                    error={errors?.sPhone}
                    disabled={isTeacher}
                />

                <Input
                    {...register("sSchool", {
                      required: isParent ? false : "School Name is required"
                    })}
                    label="School Name"
                    type="text"
                    placeholder="Enter school name"
                    error={errors?.sSchool}
                    // disabled={isTeacher}
                />
            </div>

            <div className='flex items-center gap-3 mt-6 pt-6 border-t border-neutral-300'>
                <Button variant='Darkgray' type="button" onClick={handleBackClick} disabled={isPending || isUploading}>
                    Cancel
                </Button>
                <Button type="submit" isLoading={isPending || isUploading}>Save Changes</Button>
            </div>
        </form>
  )
}

EditStudentInfo.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
  userdata: PropTypes.object,
  profileImg: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  sImage: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(File)]),
  setIsEdit: PropTypes.func,
  setProfileImg: PropTypes.func,
  eRole: PropTypes.string,
  childId: PropTypes.string
}

export default EditStudentInfo
