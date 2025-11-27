'use client'
import React, { useEffect, useMemo, useState } from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import IconDelete from '@/shared/icon/delete'
import Button from '@/shared/ui/button'
import CustomSelect from '@/shared/ui/select'
import Link from 'next/link'
import PropTypes from 'prop-types'
import NoData from '@/shared/ui/noData'

function BulkStudentUploadList({ students = [], onBack, onImport }) {
  const [visibleStudents, setVisibleStudents] = useState(students)
  const [selectedStudents, setSelectedStudents] = useState([])
  const [selectedGrade, setSelectedGrade] = useState(null)

  const gradeOptions = useMemo(() => {
    const uniqueGrades = [...new Set(students?.map(s => s?.grade)?.filter(Boolean) || [])]
      ?.sort((a, b) => a?.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })) || []

    return [
      { label: 'All Grades', value: '' },
      ...uniqueGrades?.map(grade => ({ label: grade, value: grade })) || []
    ]
  }, [students])

  useEffect(() => {
    setVisibleStudents(students || [])
    setSelectedStudents([])
    setSelectedGrade(null)
  }, [students])

  useEffect(() => {
    if (!selectedGrade || selectedGrade?.value === '') {
      setVisibleStudents(students || [])
    } else {
      setVisibleStudents(students?.filter(student => student?.grade === selectedGrade?.value) || [])
    }
    setSelectedStudents([])
  }, [selectedGrade, students])

  const handleStudentSelect = (studentId, checked) => {
    const id = String(studentId)
    if (checked) {
      setSelectedStudents(prev => [...(prev || []), id])
    } else {
      setSelectedStudents(prev => prev?.filter(existingId => existingId !== id) || [])
    }
  }

  const handleDeleteStudent = (studentId) => {
    const id = String(studentId)
    setVisibleStudents(prev => prev?.filter(student => String(student?.id) !== id) || [])
    setSelectedStudents(prev => prev?.filter(existingId => existingId !== id) || [])
  }

  const handleImportClick = () => {
    if (typeof onImport !== 'function') return

    const ids = new Set(selectedStudents || [])
    const rowsToImport = ids?.size > 0 ? visibleStudents?.filter(student => ids?.has(String(student?.id))) : visibleStudents

    onImport(rowsToImport)
  }

  const handleBackClick = (e) => {
    e.preventDefault()
    if (typeof onBack === 'function') {
      onBack()
    }
  }

  const studentsCount = visibleStudents?.length || 0
  const importCount = selectedStudents?.length > 0 ? selectedStudents?.length : studentsCount

  return (
        <>
            <div className='flex items-center mxs:flex-col mxs:items-start justify-between gap-4'>
                <div className='flex items-center gap-4'>
                    <Link
                        href='#'
                        onClick={handleBackClick}
                        className='w-10 h-10 mxs:w-8 mxs:h-8 text-neutral-950 flex-shrink-0 rotate-180'
                    >
                        <IconArrowRight />
                    </Link>
                    <div className=''>
                        <h5 className='text-[28px]/[36px] mxs:text-xl font-bold text-[#F3F4F6]'>Bulk Student Upload</h5>
                        <p className='text-base mxs:text-xs text-neutral-900 mt-1'>Upload a CSV file to add multiple students at once</p>
                    </div>
                </div>
                <CustomSelect
                    parentClass='w-[164px] mxs:w-full flex-shrink-0 relative z-20'
                    className='learning-select'
                    placeholder='All Grades'
                    options={gradeOptions}
                    value={selectedGrade}
                    onChange={(selected) => setSelectedGrade(selected)}
                    storeCompleteObject={true}
                />
            </div>
            <div className=''>
                <div className='rounded-t-xl overflow-hidden border border-neutral-200 mxs:overflow-x-auto max-h-[500px] overflow-y-auto mt-6'>
                    <table className='w-full table-common mxsm:whitespace-nowrap '>
                        <thead className=' sticky top-0 z-10'>
                            <tr>
                                <th className='w-14'></th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Grade</th>
                                <th>Age</th>
                                <th>Phone</th>
                                <th className='!text-center'>Action</th>
                            </tr>
                        </thead>
                        <tbody className=''>
                            {visibleStudents?.length > 0 ? visibleStudents?.map((student) => (
                                <tr key={student?.id}>
                                    <td>
                                        <div className='form-group mx-auto text-center !mb-0'>
                                            <input
                                                type='checkbox'
                                                id={`student-${student?.id}`}
                                                checked={selectedStudents?.includes(String(student?.id))}
                                                onChange={(e) => handleStudentSelect(student?.id, e?.target?.checked)}
                                            />
                                            <label htmlFor={`student-${student?.id}`} className='text-sm before:!mr-0 text-neutral-600'>
                                            </label>
                                        </div>
                                    </td>
                                    <td>{student?.name}</td>
                                    <td>{student?.email}</td>
                                    <td>{student?.grade}</td>
                                    <td>{student?.age}</td>
                                    <td>{student?.phone}</td>
                                    <td className='text-center'>
                                        <button
                                            className='text-primary w-4 h-4 mx-auto'
                                            onClick={() => handleDeleteStudent(student?.id)}
                                        >
                                            <IconDelete />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan='7' className='text-center text-neutral-900 py-10'>
                                        <NoData message='No students available. Please upload a CSV file again.' className='text-xs mxs:text-sm' />
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className='flex items-center justify-between border border-neutral-200 border-t-0 rounded-b-xl bg-neutral-50 p-4'>
                    <Button variant='lightGray' onClick={handleBackClick}>Cancel</Button>
                    <Button disabled={studentsCount === 0} onClick={handleImportClick}>
                        Import {importCount} Student{importCount === 1 ? '' : 's'}
                    </Button>
                </div>
            </div>
        </>
  )
}

BulkStudentUploadList.propTypes = {
  students: PropTypes.array.isRequired,
  onBack: PropTypes.func.isRequired,
  onImport: PropTypes.func.isRequired
}

export default BulkStudentUploadList
