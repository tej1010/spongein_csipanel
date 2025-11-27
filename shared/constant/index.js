import IconParent from "../icon/parent"
import IconSchoolAdmin from "../icon/schoolAdmin"
import IconStudent from "../icon/student"

const getModeWiseData = (type) => {
  const MODE = process.env.NEXT_PUBLIC_APP_MODE || 'DEVELOPMENT'
  const BASE_URL = {
    DEVELOPMENT: process.env.NEXT_PUBLIC_API_BASE_URL_DEVELOPMENT || 'https://spongein-api.lc.webdevprojects.cloud/api',
    PRODUCTION: process.env.NEXT_PUBLIC_API_BASE_URL_PRODUCTION || 'https://spongein-prod-api.lc.webdevprojects.cloud/api'
  }
  const S3_BASE_URL = {
    DEVELOPMENT: process.env.NEXT_PUBLIC_S3_BASE_URL_DEVELOPMENT || 'https://spongein-media.s3.ap-south-1.amazonaws.com/',
    PRODUCTION: process.env.NEXT_PUBLIC_S3_BASE_URL_PRODUCTION || 'https://spongein-prod-media.s3.af-south-1.amazonaws.com/'
  }
  const typeMapping = {
    AXIOS_BASE_URL: BASE_URL[MODE] || '',
    S3_BASE_URL: S3_BASE_URL[MODE] || ''
  }
  return typeMapping[type]
}

export const NEXT_AXIOS_BASE_URL = getModeWiseData('AXIOS_BASE_URL')
export const DOMAIN = process.env.NEXT_PUBLIC_DOMAIN || 'https://spongein.lc.webdevprojects.cloud/'
export const WEBSITE_NAME = process.env.NEXT_PUBLIC_WEBSITE_NAME || 'Spongein'
export const EMAIL_REG_EXP = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[A-Za-z\d\W]{8,}$/
export const PHONE_REGEX = /^[0-9+\-\s()]+$/
export const NAME_REGEX = /^[a-zA-Z\s]+$/
export const S3_BASE_URL = getModeWiseData('S3_BASE_URL')

export const ROLE_MAP = {
  teacher: "Teacher",
  parent: "Parent",
  student: "Student"
}

export const PLAN_MAP = {
  preemium: "Preemium",
  freemium: "Freemium"
}

export const PLANS = {
  freemium: {
    title: 'Freemium',
    price: '₹0',
    subtitle: '7-day trial',
    features: [
      'First video of each topic',
      'Basic progress tracking',
      'Limited AI tutor access'
    ]
  },
  premium: {
    title: 'Premium',
    price: '₹299',
    subtitle: '/month',
    badge: 'Popular',
    features: [
      'Full access to all content',
      'Unlimited AI tutor sessions',
      'Advanced progress analytics',
      'Gamified badges & achievements',
      'Parent/School dashboards'
    ]
  }
}

export const SUBSCRIPTION_TYPE_LABELS = {
  P: 'Premium',
  F: 'Freemium'
}

export const PERIOD_OPTIONS = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' }
]

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' }
]

export const roles = [
  {
    value: 'student',
    label: 'Student',
    description: 'I want to learn and improve my grades.',
    icon: <IconStudent />
  },
  {
    value: 'parent',
    label: 'Parent',
    description: 'I want to track my child\'s progress.',
    icon: <IconParent />
  },
  {
    value: 'teacher',
    label: 'School Admin / Teacher',
    description: 'I want to manage my students\' progress.',
    icon: <IconSchoolAdmin />
  }
]

export const disconnectReasons = {
  0: "CLIENT_INITIATED",
  1: "DUPLICATE_IDENTITY",
  2: "SERVER_SHUTDOWN",
  3: "PARTICIPANT_REMOVED",
  4: "STATE_MISMATCH",
  5: "TOKEN_EXPIRED",
  6: "JOIN_FAILURE",
  7: "INVALID_AUTH"
}
export const getWsUrl = (params) => {
  return `wss://api.heygen.com/v1/ws/streaming.chat?${params}`
}

export const ALLOWED_FILE_FORMATS = {
  CSV: {
    extensions: ['.csv'],
    mimeTypes: ['text/csv', 'application/vnd.ms-excel'],
    accept: '.csv,text/csv'
  }
  // Add more file formats here in the future
  // EXCEL: {
  //   extensions: ['.xlsx', '.xls'],
  //   mimeTypes: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'],
  //   accept: '.xlsx,.xls'
  // }
}

export const getFileFormatAcceptString = (formats = ['CSV']) => {
  return formats.map(format => ALLOWED_FILE_FORMATS[format]?.accept).filter(Boolean).join(',')
}

export const isValidFileFormat = (file, formats = ['CSV']) => {
  if (!file) return false

  const allowedExtensions = formats.flatMap(format =>
    ALLOWED_FILE_FORMATS[format]?.extensions || []
  )
  const allowedMimeTypes = formats.flatMap(format =>
    ALLOWED_FILE_FORMATS[format]?.mimeTypes || []
  )

  const hasValidExtension = allowedExtensions.some(ext =>
    file.name.toLowerCase().endsWith(ext.toLowerCase())
  )
  const hasValidMimeType = allowedMimeTypes.includes(file.type)

  return hasValidExtension || hasValidMimeType
}

export const getFileFormatErrorMessage = (formats = ['CSV']) => {
  const formatNames = formats.map(format => {
    const formatData = ALLOWED_FILE_FORMATS[format]
    if (formatData) {
      return formatData.extensions.join(', ')
    }
    return ''
  }).filter(Boolean).join(' or ')

  return `Please upload a file with ${formatNames} extension only`
}

// Utility functions for device detection
export const getDeviceType = () => {
  if (typeof window === 'undefined') return 'desktop'
  const userAgent = navigator.userAgent || navigator.vendor || window.opera
  const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase())
  return isMobile ? 'mobile' : 'desktop'
}

export const getDeviceOS = () => {
  if (typeof window === 'undefined') return 'Unknown'
  const userAgent = navigator.userAgent || navigator.vendor || window.opera

  if (/android/i.test(userAgent)) return 'Android'
  if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) return 'iOS'
  if (/win/i.test(userAgent)) return 'Windows'
  if (/mac/i.test(userAgent)) return 'macOS'
  if (/linux/i.test(userAgent)) return 'Linux'
  if (/x11/i.test(userAgent)) return 'Unix'

  return 'Unknown'
}

export const getBrowser = () => {
  if (typeof window === 'undefined') return 'Unknown'
  const userAgent = navigator.userAgent || navigator.vendor || window.opera

  if (userAgent.indexOf('Firefox') > -1) return 'Firefox'
  if (userAgent.indexOf('Opera') > -1 || userAgent.indexOf('OPR') > -1) return 'Opera'
  if (userAgent.indexOf('Chrome') > -1 && userAgent.indexOf('Edg') === -1) return 'Chrome'
  if (userAgent.indexOf('Safari') > -1 && userAgent.indexOf('Chrome') === -1) return 'Safari'
  if (userAgent.indexOf('Edg') > -1) return 'Edge'
  if (userAgent.indexOf('MSIE') > -1 || userAgent.indexOf('Trident/') > -1) return 'IE'

  return 'Unknown'
}

// Format seconds to HH:MM:SS
export const formatDuration = (seconds) => {
  if (!seconds || isNaN(seconds)) return '00:00:00'

  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}
export const timeToSeconds = (timeString) => {
  const [hours, minutes, seconds] = timeString.split(':').map(Number)
  return hours * 3600 + minutes * 60 + seconds
}

export const addDurations = (time1, time2) => {
  if (!time1 && !time2) return '00:00:00'
  if (!time1) return time2
  if (!time2) return time1
  const toSeconds = (time) => {
    const [h = 0, m = 0, s = 0] = time.split(':').map(Number)
    return h * 3600 + m * 60 + s
  }

  const totalSeconds = toSeconds(time1) + toSeconds(time2)

  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return [hours, minutes, seconds]
    .map((val) => String(val).padStart(2, '0'))
    .join(':')
}
export const percentageWatched = (lastPosSeconds, totalSeconds) => {
  return ((timeToSeconds(lastPosSeconds) / timeToSeconds(totalSeconds)) * 100).toFixed(2)
}

export const STATUS_OPTIONS = [
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' }
]

export const PLAN_OPTIONS = [
  { label: 'Premium', value: 'premium' },
  { label: 'Freemium', value: 'freemium' }
]
