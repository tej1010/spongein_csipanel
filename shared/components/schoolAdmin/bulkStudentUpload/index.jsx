'use client'

import React, { useCallback, useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import BulkStudentCSV from './bulkStudentCSV'
import BulkStudentUploadList from './bulkStudentUploadList'
import BulkUploadStatus from '../bulkUploadStatus'
import { bulkAddSchoolStudents } from '@/api/school'

const getFieldValue = (row, fieldName) => {
  if (!row) return ''

  // Case-insensitive lookup
  const key = Object.keys(row || {})?.find(
    k => k?.toLowerCase() === fieldName?.toLowerCase()
  )

  if (key) {
    const value = row?.[key]
    if (value !== undefined && value !== null) {
      const trimmed = String(value)?.trim()
      if (trimmed) return trimmed
    }
  }
  return ''
}

const normalizeStudents = (rows) => {
  if (!Array.isArray(rows)) return []

  return rows?.map((row, index) => {
    const ageValue = getFieldValue(row, 'age')
    const parsedAge = ageValue ? Number.parseInt(ageValue, 10) : null

    return {
      id: `student-${index}`,
      name: getFieldValue(row, 'name'),
      email: getFieldValue(row, 'email'),
      grade: getFieldValue(row, 'grade'),
      age: parsedAge && !Number.isNaN(parsedAge) ? parsedAge : ageValue || '',
      phone: getFieldValue(row, 'phone')
    }
  }) || []
}

function BulkStudentUpload() {
  const queryClient = useQueryClient()
  const [csvRows, setCsvRows] = useState(null)
  const [uploadStatus, setUploadStatus] = useState(null) // 'success', 'failed', or null
  const [validationErrors, setValidationErrors] = useState([])
  const [studentCount, setStudentCount] = useState(0)

  const handleValidCSVData = useCallback((rows) => {
    setCsvRows(rows)
    setUploadStatus(null)
    setValidationErrors([])
  }, [])

  const handleBackToUpload = useCallback(() => {
    setCsvRows(null)
    setUploadStatus(null)
    setValidationErrors([])
  }, [])

  const handleBackFromStatus = useCallback(() => {
    setUploadStatus(null)
    setValidationErrors([])
    setCsvRows(null)
  }, [])

  const students = useMemo(() => normalizeStudents(csvRows), [csvRows])

  const { mutateAsync: handleImportStudents } = useMutation({
    mutationKey: ['bulkAddSchoolStudents'],
    mutationFn: async (rowsToImport) => {
      const studentsPayload = rowsToImport?.map((row) => ({
        sName: row?.name,
        sEmail: row?.email,
        sGrade: row?.grade,
        sPhone: row?.phone,
        nAge: row?.age
      }))

      return await bulkAddSchoolStudents({ students: studentsPayload })
    },
    onSuccess: (response, rowsToImport) => {
      queryClient.invalidateQueries({ queryKey: ['schoolStudents'] })
      if (response?.data) {
        const responseData = response?.data

        if (responseData?.success === true) {
          const count = responseData?.data?.total || rowsToImport?.length
          setStudentCount(count)
          setUploadStatus('success')
          setValidationErrors([])
        } else {
          const errors = responseData?.data?.validationErrors || responseData?.validationErrors || []
          setValidationErrors(errors)
          setUploadStatus('failed')
          setStudentCount(0)
        }
      } else {
        // Error response
        setUploadStatus('failed')
        setValidationErrors([])
        setStudentCount(0)
      }
    },
    onError: (error) => {
      const errorResponse = error?.response?.data

      const errors = errorResponse?.data?.validationErrors || errorResponse?.validationErrors || []

      if (Array.isArray(errors) && errors?.length > 0) {
        setValidationErrors(errors)
        setUploadStatus('failed')
        setStudentCount(0)
      } else {
        setUploadStatus('failed')
        setValidationErrors([])
        setStudentCount(0)
      }
    }
  })

  if (uploadStatus) {
    return (
      <BulkUploadStatus
        status={uploadStatus}
        studentCount={studentCount}
        title='Bulk Upload Status'
        backUrl='#'
        validationErrors={validationErrors}
        onSkip={handleBackFromStatus}
        onContinuePayment={handleBackFromStatus}
        onClose={handleBackFromStatus}
        onTryAgain={handleBackFromStatus}
      />
    )
  }

  return (
        <div className='py-11 mxs:py-8'>
          <div className='container'>
            {students?.length > 0 ? (
              <BulkStudentUploadList
                students={students}
                onBack={handleBackToUpload}
                onImport={handleImportStudents}
              />
            ) : (
              <BulkStudentCSV onValidData={handleValidCSVData} />
            )}
          </div>
        </div>
  )
}

export default BulkStudentUpload
