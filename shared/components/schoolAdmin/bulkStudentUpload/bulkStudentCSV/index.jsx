"use client"

import React, { useEffect } from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import Link from 'next/link'
import IconDocument from '@/shared/icon/document'
import Button from '@/shared/ui/button'
import IconDownload from '@/shared/icon/download'
import IconUpload from '@/shared/icon/upload'
import useCSVUpload from '@/shared/hooks/useCSVUpload'
import PropTypes from 'prop-types'
import { downloadCSVTemplate } from '@/shared/utils/csvDownload'

function BulkStudentCSV({ onValidData }) {
  const {
    selectedFile,
    isDragging,
    fileInputRef,
    handleFileInputChange,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleClick,
    acceptString,
    error,
    validationErrors,
    isValidating,
    validatedData,
    isValid
  } = useCSVUpload()

  useEffect(() => {
    if (typeof onValidData === 'function' && isValid && Array.isArray(validatedData) && validatedData?.length > 0) {
      onValidData(validatedData)
    }
  }, [isValid, onValidData, validatedData])

  const handleDownloadTemplate = () => {
    downloadCSVTemplate()
  }

  return (
        <>
            <div className='flex items-center gap-4'>
                <Link href='/' className='w-10 h-10 mxs:w-8 mxs:h-8 text-neutral-950 flex-shrink-0 rotate-180'>
                    <IconArrowRight />
                </Link>
                <div className=''>
                    <h5 className='text-[28px]/[36px] mxs:text-xl font-bold text-[#F3F4F6]'>Bulk Student Upload</h5>
                    <p className='text-base mxs:text-xs text-neutral-900 mt-1'>Upload a CSV file to add multiple students at once</p>
                </div>
            </div>
            <div className='p-8 bg-neutral-50 border border-neutral-200 rounded-xl mt-6'>
                <h6 className='text-base text-white font-semibold flex items-center gap-3'><span className='w-5 h-5 text-primary'><IconDocument /></span> CSV Format Requirements:</h6>
                <ul className='list-disc list-outside mt-4 space-y-2 text-base text-white pl-8 break-words'>
                    <li>Headers: Name, Email, Grade, Age, Phone</li>
                    <li>Grade name should be in the format of &quot;Grade 1&quot;, &quot;Grade 2&quot;, &quot;Grade 3&quot;, etc.</li>
                    <li>Age must be between 3-25</li>
                    <li>Example: John Doe,john@email.com,5, 11, 1234567890</li>
                </ul>
                <Button variant='lightGray' className='mt-4' onClick={handleDownloadTemplate}><span className='w-6 h-6'><IconDownload /></span> Download CSV Template</Button>
            </div>
            <div className='p-8 bg-neutral-50 rounded-xl mt-6'>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileInputChange}
                    accept={acceptString}
                    className="hidden"
                />
                <div
                    className={`flex items-center flex-col justify-center h-[290px] w-full p-4 border-dashed border-2 rounded-xl cursor-pointer transition-colors ${error || validationErrors?.length > 0 ? 'border-primary' : isValid ? 'border-green-500' : 'border-neutral-700'} ${isDragging ? 'bg-neutral-100' : ''}`}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={handleClick}
                >
                    <div className='text-center'>
                        <span className='w-[60px] h-[60px] mxs:w-12 mxs:h-12 block text-neutral-800 mx-auto'><IconUpload /></span>
                        <p className='mt-4 text-lg mxs:text-sm text-white font-medium'>Drop CSV file here or click to browse</p>
                        <p className='text-neutral-800 text-sm mxs:text-xs mt-2 '>Supports CSV files only</p>
                        {selectedFile && (
                            <p className='text-sm mxs:text-xs mt-2 font-medium'>Selected: {selectedFile?.name}</p>
                        )}
                        {isValidating && (
                            <p className='text-neutral-800 text-sm mxs:text-xs mt-2'>Validating CSV file...</p>
                        )}
                        {isValid && validatedData && (
                            <p className='text-green-500 text-sm mxs:text-xs mt-2 font-medium'>CSV file is valid ({validatedData?.length} rows)</p>
                        )}
                    </div>
                </div>
                {error && (
                    <p className='text-primary text-xs mt-2'>{error}</p>
                )}
                {validationErrors?.length > 0 && (
                    <div className='mt-4 p-4 bg-red-50 border border-primary rounded-lg'>
                        <p className='text-primary text-sm font-semibold mb-2'>Validation Errors ({validationErrors?.length}):</p>
                        <ul className='list-disc list-inside space-y-1 max-h-60 overflow-y-auto'>
                            {validationErrors?.map((err, index) => (
                                <li key={index} className='text-primary text-xs'>{err}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </>
  )
}

BulkStudentCSV.propTypes = {
  onValidData: PropTypes.func.isRequired
}

export default BulkStudentCSV
