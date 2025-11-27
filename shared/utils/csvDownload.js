/**
 * Downloads a CSV template file with sample data
 * @param {string} filename - Optional filename for the downloaded file (default: 'student_template.csv')
 * @param {Array<Array<string>>} sampleData - Optional custom sample data rows (default: uses predefined sample data)
 */
export const downloadCSVTemplate = (filename = 'student_template.csv', sampleData = null) => {
  // Default sample data matching CSV format requirements
  const defaultSampleData = [
    ['Name', 'Email', 'Grade', 'Age', 'Phone'],
    ['John Doe', 'john@email.com', 'Grade 5', '11', '1234567890'],
    ['Jane Smith', 'jane@email.com', 'Grade 3', '8', '9876543210'],
    ['Bob Johnson', 'bob@email.com', 'Grade 7', '13', '5551234567']
  ]

  // Use provided sample data or default
  const dataToUse = sampleData || defaultSampleData

  // Create CSV content
  const csvContent = dataToUse.map(row => row.join(',')).join('\n')

  // Create a Blob with the CSV content
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })

  // Create a download link
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)

  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'

  // Trigger download
  document.body.appendChild(link)
  link.click()

  // Clean up
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
