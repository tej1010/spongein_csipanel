import { getFileFormatAcceptString, isValidFileFormat, getFileFormatErrorMessage } from '@/shared/constant'
import { useState, useRef } from 'react'
import { validateCSVData } from '@/shared/utils/csvValidator'

function useCSVUpload(allowedFormats = ['CSV']) {
  const [selectedFile, setSelectedFile] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState(null)
  const [validationErrors, setValidationErrors] = useState([])
  const [isValidating, setIsValidating] = useState(false)
  const [validatedData, setValidatedData] = useState(null)
  const fileInputRef = useRef(null)

  const validateCSVContent = async (file) => {
    setIsValidating(true)
    setValidationErrors([])

    try {
      const text = await file.text()
      const validationResult = validateCSVData(text)

      if (validationResult.isValid) {
        setValidatedData(validationResult.data)
        setValidationErrors([])
      } else {
        setValidationErrors(validationResult.errors)
        setValidatedData(null)
      }
    } catch (err) {
      setValidationErrors([`Error reading file: ${err.message}`])
      setValidatedData(null)
    } finally {
      setIsValidating(false)
    }
  }

  const handleFileSelect = (file) => {
    if (file && isValidFileFormat(file, allowedFormats)) {
      setSelectedFile(file)
      setError(null)
      setValidationErrors([])
      setValidatedData(null)

      // Validate CSV content
      validateCSVContent(file)
      return true
    } else {
      setError(getFileFormatErrorMessage(allowedFormats))
      setSelectedFile(null)
      setValidationErrors([])
      setValidatedData(null)
      return false
    }
  }

  const handleFileInputChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const resetFile = () => {
    setSelectedFile(null)
    setError(null)
    setValidationErrors([])
    setValidatedData(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const acceptString = getFileFormatAcceptString(allowedFormats)

  return {
    selectedFile,
    isDragging,
    fileInputRef,
    handleFileInputChange,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    handleClick,
    resetFile,
    acceptString,
    error,
    validationErrors,
    isValidating,
    validatedData,
    isValid: validationErrors.length === 0 && validatedData !== null
  }
}

export default useCSVUpload
