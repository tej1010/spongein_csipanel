import axios from 'axios'
import { authUtils } from './authToken'
import { NEXT_AXIOS_BASE_URL } from '@/shared/constant'
import { showToaster } from '../components/toaster/helper'
import allRoutes from './allRoutes'

const axiosApi = axios.create({
  baseURL: NEXT_AXIOS_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true'
  }
})

axiosApi.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    config.headers.authorization = authUtils.getToken()
  }
  return config
})

axiosApi.interceptors.response.use(
  (config) => config,
  (err) => {
    if (typeof window !== 'undefined' && err.status === 401) {
      authUtils.removeToken()
      window.location.href = allRoutes?.login
    }

    showToaster({ msg: err?.response?.data?.message || err?.message || 'Something went wrong', eType: 'e' })
    return Promise.reject(err)
  }
)

export default axiosApi
