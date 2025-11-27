import { EMAIL_REG_EXP, PHONE_REGEX, NAME_REGEX } from '@/shared/constant'

// Expected CSV headers
export const REQUIRED_HEADERS = ['Name', 'Email', 'Grade', 'Age', 'Phone']

// Parse CSV text to array of objects
export const parseCSV = (csvText) => {
  const lines = csvText.split('\n')
  if (lines.length === 0) return { headers: [], data: [] }

  // Find the header row (first non-empty line)
  let headerLineIndex = -1
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim()) {
      headerLineIndex = i
      break
    }
  }

  if (headerLineIndex === -1) return { headers: [], data: [] }

  // Parse headers
  const headers = lines[headerLineIndex].split(',').map(h => h.trim())

  // Parse data rows (including empty rows to preserve row numbers)
  const data = []
  for (let i = headerLineIndex + 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim())
    const row = {}
    let isEmpty = true

    headers.forEach((header, index) => {
      const value = values[index] || ''
      row[header] = value
      if (value.trim() !== '') {
        isEmpty = false
      }
    })

    // Mark row as empty
    row._isEmpty = isEmpty
    row._originalRowIndex = i + 1 // 1-based row index in CSV
    data.push(row)
  }

  return { headers, data }
}

// Validate Name field
export const validateName = (name, rowIndex) => {
  const errors = []

  if (!name || name.trim() === '') {
    errors.push(`Row ${rowIndex + 1}: Name is required`)
    return errors
  }

  if (!NAME_REGEX.test(name.trim())) {
    errors.push(`Row ${rowIndex + 1}: Name should only contain letters and spaces (no numbers or special characters)`)
  }

  if (name.trim().length < 2) {
    errors.push(`Row ${rowIndex + 1}: Name should be at least 2 characters long`)
  }

  return errors
}

// Validate Email field
export const validateEmail = (email, rowIndex) => {
  const errors = []

  if (!email || email.trim() === '') {
    errors.push(`Row ${rowIndex + 1}: Email is required`)
    return errors
  }

  if (!EMAIL_REG_EXP.test(email.trim())) {
    errors.push(`Row ${rowIndex + 1}: Invalid email format`)
  }

  return errors
}

// Validate Grade field
export const validateGrade = (grade, rowIndex) => {
  const errors = []

  if (!grade || grade.trim() === '') {
    errors.push(`Row ${rowIndex + 1}: Grade is required`)
    return errors
  }

  return errors
}

// Validate Age field
export const validateAge = (age, rowIndex) => {
  const errors = []

  if (!age || age.trim() === '') {
    errors.push(`Row ${rowIndex + 1}: Age is required`)
    return errors
  }

  const ageNum = parseInt(age.trim(), 10)
  if (isNaN(ageNum)) {
    errors.push(`Row ${rowIndex + 1}: Age must be a valid number`)
  } else if (ageNum < 3 || ageNum > 25) {
    errors.push(`Row ${rowIndex + 1}: Age must be between 3 and 25`)
  }

  return errors
}

// Validate Phone field (optional)
export const validatePhone = (phone, rowIndex) => {
  const errors = []

  // Phone is optional, but if provided, validate it
  if (phone && phone.trim() !== '') {
    if (!PHONE_REGEX.test(phone.trim())) {
      errors.push(`Row ${rowIndex + 1}: Invalid phone number format`)
    }

    // Check minimum length (at least 10 digits)
    const digitsOnly = phone.replace(/\D/g, '')
    if (digitsOnly.length < 10) {
      errors.push(`Row ${rowIndex + 1}: Phone number should have at least 10 digits`)
    }
  }

  return errors
}

// Main validation function
export const validateCSVData = (csvText) => {
  const errors = []
  const warnings = []

  try {
    const { headers, data } = parseCSV(csvText)

    // Validate headers
    const missingHeaders = REQUIRED_HEADERS.filter(
      header => !headers.some(h => h.toLowerCase() === header.toLowerCase())
    )

    if (missingHeaders.length > 0) {
      errors.push(`Missing required headers: ${missingHeaders.join(', ')}`)
      return { isValid: false, errors, warnings, data: [] }
    }

    // Check if headers are in correct order (optional check)
    const headerOrder = headers.map(h => h.trim())
    const expectedOrder = REQUIRED_HEADERS.map(h => h.toLowerCase())
    const actualOrder = headerOrder.map(h => h.toLowerCase())

    if (JSON.stringify(actualOrder) !== JSON.stringify(expectedOrder)) {
      warnings.push(`Headers are not in the expected order. Expected: ${REQUIRED_HEADERS.join(', ')}`)
    }

    // Validate each row
    // Filter out empty rows for validation check
    const nonEmptyRows = data.filter(row => !row._isEmpty)

    if (nonEmptyRows.length === 0) {
      errors.push('CSV file contains no data rows')
      return { isValid: false, errors, warnings, data: [] }
    }

    data.forEach((row, index) => {
      // Skip validation for empty rows
      if (row._isEmpty) {
        return
      }

      // Use original row index from CSV file for accurate error reporting
      const rowIndex = row._originalRowIndex || (index + 2)

      // Validate Name (case-insensitive)
      const nameValue = row.Name || row.name || row.NAME || ''
      errors.push(...validateName(nameValue, rowIndex))

      // Validate Email (case-insensitive)
      const emailValue = row.Email || row.email || row.EMAIL || ''
      errors.push(...validateEmail(emailValue, rowIndex))

      // Validate Grade (case-insensitive)
      const gradeValue = row.Grade || row.grade || row.GRADE || ''
      errors.push(...validateGrade(gradeValue, rowIndex))

      // Validate Age (case-insensitive)
      const ageValue = row.Age || row.age || row.AGE || ''
      errors.push(...validateAge(ageValue, rowIndex))

      // Validate Phone (case-insensitive, optional)
      const phoneValue = row.Phone || row.phone || row.PHONE || ''
      errors.push(...validatePhone(phoneValue, rowIndex))
    })

    // Filter out empty rows and remove internal properties before returning
    const cleanData = data
      .filter(row => !row._isEmpty)
      .map(row => {
        const { _isEmpty, _originalRowIndex, ...cleanRow } = row
        return cleanRow
      })

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
      data: errors.length === 0 ? cleanData : []
    }
  } catch (error) {
    errors.push(`Error parsing CSV file: ${error.message}`)
    return { isValid: false, errors, warnings, data: [] }
  }
}
