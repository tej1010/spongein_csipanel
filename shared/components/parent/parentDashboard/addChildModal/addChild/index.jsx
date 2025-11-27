import Button from '@/shared/ui/button'
import Input from '@/shared/ui/input'
import CustomSelect from '@/shared/ui/select'
import React, { useState, useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import MyImage from '@/shared/ui/myImage'
import NoProfilePic from '@/assets/images/no-profile.svg'
import IconUpload from '@/shared/icon/upload'
import { showToaster } from '@/shared/components/toaster/helper'
import { useForm } from 'react-hook-form'
import { EMAIL_REG_EXP, GENDER_OPTIONS, NAME_REGEX, PHONE_REGEX } from '@/shared/constant'
import useUpload from '@/shared/hooks/useUpload'
import { getGradList } from '@/api/user'
import { useMutation } from '@tanstack/react-query'
import { checkExistUser } from '@/api/auth/auth.mutation'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'
import { useUserData } from '@/shared/hooks/useUserData'

function AddChild({ onClose, onNext, initialData, userRole }) {
  const [preview, setPreview] = useState(NoProfilePic)
  const [loading, setLoading] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const { upload, isLoading: uploadLoading } = useUpload()
  const { userData } = useUserData()

  // Fetch grades data using infinite query with search and pagination
  const {
    data: gradesList,
    onScrollBottom: handleMenuScrollToBottom,
    onSearch: handleSearch,
    isFetchingNextPage,
    isFetching
  } = useGenericInfiniteQuery({
    queryKey: 'gradeList',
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

  // Check if user exists (email or mobile)
  const { mutateAsync: checkExistUserMutate } = useMutation({
    mutationKey: ['checkExistUser'],
    mutationFn: checkExistUser,
    onError: (error, variables) => {
      setError(variables?.sType === 'E' ? 'sEmail' : 'sPhone', {
        type: 'manual',
        message: error?.response?.data?.message || 'This email/mobile number is already registered'
      })
    }
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    setError,
    clearErrors,
    control,
    reset
  } = useForm({
    defaultValues: {
      sImage: '',
      sName: '',
      sEmail: '',
      sPhone: '',
      sGender: '',
      nAge: '',
      sSchool: '',
      iGradeId: ''
    },
    mode: 'onChange'
  })

  const isTeacher = userRole === 'teacher'
  const teacherSchoolName = userData?.user?.sSchool || ''

  useEffect(() => {
    if (initialData) {
      if (initialData.sImage) {
        setPreview(initialData.sImage)
      }

      reset({
        sImage: initialData.sImage || '',
        sName: initialData.sName || '',
        sEmail: initialData.sEmail || '',
        sPhone: initialData.sPhone || '',
        sGender: initialData.sGender || '',
        nAge: initialData.nAge || '',
        sSchool: initialData.sSchool || (isTeacher ? teacherSchoolName : ''),
        iGradeId: initialData.iGradeId || ''
      })
    } else if (isTeacher && teacherSchoolName) {
      // Pre-fill school name for teachers when adding new student
      setValue('sSchool', teacherSchoolName, { shouldValidate: false })
      clearErrors('sSchool')
    }
  }, [initialData, reset, isTeacher, teacherSchoolName, setValue, clearErrors])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    setSelectedFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      // Validate email and mobile existence before proceeding
      const checks = []
      if (data?.sPhone && PHONE_REGEX.test(data.sPhone)) {
        checks.push(checkExistUserMutate({ sValue: data.sPhone, sType: 'M' }))
      }
      if (data?.sEmail && EMAIL_REG_EXP.test(data.sEmail)) {
        checks.push(checkExistUserMutate({ sValue: data.sEmail, sType: 'E' }))
      }

      // If any check fails, mutation onError already set field errors; stop submission
      if (checks.length) {
        const results = await Promise.allSettled(checks)
        const hasFailure = results.some(r => r.status === 'rejected')
        if (hasFailure) {
          return
        }
      }

      let uploadedImageUrl = ''

      if (selectedFile) {
        uploadedImageUrl = await upload(selectedFile, {
          sFileName: selectedFile.name,
          sPath: 'profile/',
          sContentType: selectedFile.type
        })
      }

      const payload = {
        ...data,
        sImage: uploadedImageUrl,
        iGradeId: data?.iGradeId?._id || data?.iGradeId,
        sGender: data?.sGender?.value || data?.sGender
      }
      // Ensure school name is included for teachers
      if (isTeacher && !payload.sSchool && teacherSchoolName) {
        payload.sSchool = teacherSchoolName
      }
      onNext(payload)
    } catch (error) {
      showToaster({ msg: error.response?.data?.message, eType: 'e' })
    } finally {
      setLoading(false)
    }
  }
  const title = isTeacher ? 'Add New Student' : 'Add New Child'
  const description = isTeacher ? 'Set up a new student profile to start tracking their progress and performance.' : 'Set up a new child profile and assign a subscription plan to get started.'

  return (
    <>
      <h6 className='text-xl mxs:text-base font-semibold text-white'>{title}</h6>
      <p className='text-sm mxs:text-xs text-neutral-800 mt-1.5'>{description}</p>
      <div className='grid grid-cols-2 mxs:grid-cols-1 gap-5 mxs:gap-4 border border-neutral-200 rounded-xl bg-neutral-50 px-6 py-8 mxs:py-5 mxs:px-4 mt-6 mxs:mt-4'>
        <div className='col-span-2 mxs:col-span-1 flex items-center gap-5 mxs:gap-3'>
          <MyImage width={60} height={60} className='w-[60px] h-[60px] mxs:w-12 mxs:h-12 object-cover rounded-full' src={preview} alt='profile' />
          <label className='cursor-pointer bg-transparent p-2 border border-neutral-200 text-xs font-medium flex items-center gap-2 text-neutral-950 rounded-lg'>
            Upload Photo
            <span className='w-4 h-4 block text-neutral-800'><IconUpload/></span>
            <input type='file' accept='image/*' style={{ display: 'none' }} onChange={handleImageChange} />
          </label>
        </div>
        <Input
          label='Full Name '
          placeholder={isTeacher ? 'Enter student full name' : 'Enter child full name'}
          {...register('sName', { required: 'Full name is required', pattern: { value: NAME_REGEX, message: 'Please enter a valid full name' }, validate: { nameFormat: (value) => NAME_REGEX.test(value) || 'Please enter a valid full name' } })}
          error={errors.sName?.message}
          required
        />
        <Input
          label='Mobile Number'
          type='number'
          maxLength={10}
          placeholder='+1 234-567-8900'
          {...register('sPhone', {
            required: 'Mobile number is required',
            pattern: {
              value: PHONE_REGEX,
              message: 'Please enter a valid phone number'
            },
            validate: {
              minDigits: (value) => (value?.replace(/\D/g, '')?.length === 10) || 'Please enter 10 digits'
            }
          })}
          error={errors.sPhone?.message}
          required
        />
        <CustomSelect
          name="iGradeId"
          control={control}
          rules={{ required: 'Grade is required' }}
          customLabel="Standard / Grade "
          placeholder='Select a grade'
          options={gradesList}
          getOptionLabel={(option) => option?.sName}
          getOptionValue={(option) => option?._id}
          onInputChange={handleInputChange}
          onMenuScrollToBottom={handleMenuScrollToBottom}
          isLoading={isFetching || isFetchingNextPage}
          storeCompleteObject={true}
          isClearable
          error={errors.iGradeId?.message}
          required
        />
        <Input
          label='Email'
          type='email'
          placeholder={isTeacher ? 'student@gmail.com' : 'child@gmail.com'}
          {...register('sEmail', {
            required: 'Email is required',
            pattern: {
              value: EMAIL_REG_EXP,
              message: 'Please enter a valid email address'
            },
            validate: {
              emailFormat: (value) => EMAIL_REG_EXP.test(value) || 'Please enter a valid email address'
            }
          })}
          error={errors.sEmail?.message}
          required
        />
        <CustomSelect
          name="sGender"
          control={control}
          rules={{ required: 'Gender is required' }}
          customLabel="Gender "
          placeholder="Select gender"
          options={GENDER_OPTIONS}
          getOptionLabel={(option) => option?.label}
          getOptionValue={(option) => option?.value}
          onInputChange={() => {}}
          onMenuScrollToBottom={() => {}}
          isLoading={false}
          storeCompleteObject={true}
          isClearable
          error={errors.sGender?.message}
          required
        />
        <Input
          label='Age'
          type='number'
          placeholder='Enter age'
          {...register('nAge', {
            required: 'Age is required',
            min: {
              value: 3,
              message: 'Age must be at least 3 years'
            },
            max: {
              value: 25,
              message: 'Age must be at most 25 years'
            },
            valueAsNumber: true,
            validate: {
              ageRange: (value) => (value >= 3 && value <= 25) || 'Age must be between 3 and 25 years'
            }
          })}
          error={errors.nAge?.message}
          required
        />
        <Input
          label='School'
          placeholder={isTeacher ? 'School name' : 'Enter school name'}
          parentClass='col-span-2 mxs:col-span-1'
          {...register('sSchool', {
            required: !isTeacher ? 'School name is required' : false,
            pattern: isTeacher ? undefined : { value: NAME_REGEX, message: 'Please enter a valid school name' }
          })}
          error={errors.sSchool?.message}
          required={!isTeacher}
          disabled={isTeacher}
        />
      </div>
      <div className='mt-6 pt-6 mxs:pt-4 mxs:mt-4 border-t border-neutral-200 grid grid-cols-2 mxs:grid-cols-1 gap-3'>
        <Button onClick={() => onClose(false)} variant='Darkgray' className='!w-full' disabled={loading || uploadLoading}>Cancel</Button>
        <Button onClick={handleSubmit(onSubmit)} className='w-full' disabled={loading || uploadLoading}>
          {loading || uploadLoading ? (uploadLoading ? 'Uploading...' : 'Adding...') : (isTeacher ? 'Add Student' : 'Continue')}
        </Button>
      </div>
    </>
  )
}
AddChild.propTypes = {
  onClose: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  userRole: PropTypes.string,
  initialData: PropTypes.shape({
    sImage: PropTypes.string,
    sName: PropTypes.string,
    sEmail: PropTypes.string,
    sPhone: PropTypes.string,
    sGender: PropTypes.string,
    nAge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    sSchool: PropTypes.string,
    iGradeId: PropTypes.string
  })
}

export default AddChild
