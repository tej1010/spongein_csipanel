import { percentageWatched, S3_BASE_URL } from "../constant"

export const formatTime = (time) => {
  const minutes = Math.floor(time / 60)
  const seconds = time % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/**
 * Debounce function
 * @param {Function} func - The function to debounce
 * @param {boolean} immediate - Whether to execute the function immediately
 * @returns {Function} Debounced function
 */
export function debounce(func, immediate) {
  let timeout
  return function executedFunction() {
    const context = this
    const args = arguments

    const later = () => {
      timeout = null
      if (!immediate) func.apply(context, args)
    }

    const callNow = immediate && !timeout
    clearTimeout(timeout)
    timeout = setTimeout(later, 500)
    if (callNow) func.apply(context, args)
  }
}

export const getImageUrl = url => {
  if (!url) return ''
  return `${S3_BASE_URL}${url}`
}
export function formatMinutesToTime(minutes) {
  const totalSeconds = Math.floor(minutes * 60)
  const hours = Math.floor(totalSeconds / 3600)
  const mins = Math.floor((totalSeconds % 3600) / 60)
  const secs = totalSeconds % 60

  const pad = (num) => num.toString().padStart(2, '0')

  if (hours > 0) {
    return hours + ':' + pad(mins) + ':' + pad(secs)
  } else {
    return pad(mins) + ':' + pad(secs)
  }
}
export function getDuration(start, end) {
  const startDate = new Date(start)
  const endDate = new Date(end)

  const diffMs = endDate - startDate // difference in milliseconds
  const diffSeconds = Math.floor(diffMs / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''}`
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''}`
  if (diffMinutes > 0) return `${diffMinutes} min${diffMinutes > 1 ? 's' : ''}`
  return `${diffSeconds} sec${diffSeconds > 1 ? 's' : ''}`
}
export function formatTimeHHMMSS(dateInput) {
  const date = new Date(dateInput)
  if (isNaN(date)) return "Invalid date"

  const hours = String(date.getUTCHours()).padStart(2, '0')
  const minutes = String(date.getUTCMinutes()).padStart(2, '0')
  const seconds = String(date.getUTCSeconds()).padStart(2, '0')

  return `${hours}:${minutes}:${seconds}`
}

export const getStatusInfo = (status) => {
  switch (status) {
    case 'completed':
      return { text: 'Completed', bgColor: 'bg-sky', textColor: 'text-white' }
    case 'inprogress':
      return { text: 'In Progress', bgColor: 'bg-yellow', textColor: 'text-black' }
    default:
      return { text: 'Unknown', bgColor: 'bg-gray', textColor: 'text-black' }
  }
}

export const formatWatchTime = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  return `${hours}h ${minutes}m`
}

export const getTimeAgo = (dateString) => {
  if (!dateString) {
    return '-'
  }

  const now = new Date()
  const sessionDate = new Date(dateString)

  if (isNaN(sessionDate.getTime())) {
    return '-'
  }

  const diffInHours = Math.floor((now - sessionDate) / (1000 * 60 * 60))

  if (diffInHours < 1) {
    const diffInMinutes = Math.floor((now - sessionDate) / (1000 * 60))
    return `${diffInMinutes} minutes ago`
  } else if (diffInHours < 24) {
    return `${diffInHours} hours ago`
  } else {
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays} days ago`
  }
}

export const calculateDuration = (startTime, endTime) => {
  if (!startTime || !endTime) return 'Unknown duration'
  const start = new Date(startTime)
  const end = new Date(endTime)

  if (isNaN(start) || isNaN(end)) return 'Unknown duration'

  const diffMs = Math.max(0, end - start)
  const totalSeconds = Math.floor(diffMs / 1000)

  const days = Math.floor(totalSeconds / (24 * 3600))
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ${hours} hr${hours !== 1 ? 's' : ''}`
  if (hours > 0) return `${hours} hr${hours !== 1 ? 's' : ''} ${minutes} min${minutes !== 1 ? 's' : ''}`
  if (minutes > 0) return `${minutes} min${minutes !== 1 ? 's' : ''} ${seconds} sec${seconds !== 1 ? 's' : ''}`
  return `${seconds} sec${seconds !== 1 ? 's' : ''}`
}

export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export const formatTimeApi = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  })
}

export const getTrialEndDate = () => {
  const trialEndDate = new Date()
  trialEndDate.setDate(trialEndDate.getDate() + 7)
  return trialEndDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}
export function formatSlug(slug) {
  return slug
    .replace(/-/g, ' ') // replace hyphens with spaces
    .replace(/\b\w/g, (c) => c.toUpperCase()) // capitalize first letter of each word
}

export const getLearningCardData = (item) => {
  const video = item?.iVideoId || {}
  const subject = item?.iSubjectId?.sName || ''
  const grade = item?.iGradeId?.sName || ''
  const term = item?.iTermId?.sName || ''
  const progress = percentageWatched(item?.nLastPosition, item?.nTotalDuration)
  const isCompleted = parseFloat(progress) === 100
  const watchedDate = item?.dLastWatchedAt || item?.dCreatedAt

  const formattedDate = watchedDate ? `${new Date(watchedDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })} at ${formatTimeApi(watchedDate)}` : 'Unknown date'

  const subtitle =
    [grade, subject, term].filter(Boolean).join(' • ') ||
    'No details available'

  return {
    seo: item?.seo,
    key: item._id,
    image: video?.sThumbnailUrl ? getImageUrl(video.sThumbnailUrl) : null,
    title: video?.sTitle || 'Untitled Video',
    subtitle,
    progress,
    watchedDate: formattedDate,
    isCompleted
  }
}

// Helper function to convert time string (HH:MM:SS) or seconds to hours (returns only whole hours)
export const convertWatchTimeToHours = (watchTime) => {
  if (!watchTime) return 0

  let totalHours = 0

  // If it's already a number (seconds), convert to hours
  if (typeof watchTime === 'number') {
    totalHours = watchTime / 3600
  } else if (typeof watchTime === 'string') {
    // If it's a string in HH:MM:SS format, parse it
    const parts = watchTime.split(':')
    if (parts.length === 3) {
      const hours = parseInt(parts[0], 10) || 0
      const minutes = parseInt(parts[1], 10) || 0
      const seconds = parseInt(parts[2], 10) || 0
      totalHours = hours + (minutes / 60) + (seconds / 3600)
    } else {
      // If it's a string that can be parsed as a number, treat it as seconds
      const numValue = parseFloat(watchTime)
      if (!isNaN(numValue)) {
        totalHours = numValue / 3600
      }
    }
  }

  return Math.round(totalHours)
}

export const watchStatus = [
  { label: 'All', value: '' },
  { label: 'ReWatched', value: 'fully_watched' },
  { label: 'In Progress', value: 'pending' }
]
