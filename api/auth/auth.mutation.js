import axiosApi from '@/shared/lib/axios'

export function login(data) {
  return axiosApi.post('/user/login/v1', data)
}

export function forgotPassword(data) {
  return axiosApi.post('/user/forgot-password/v1', data)
}

export function resetPassword(data) {
  return axiosApi.post('/api/user/auth/reset-password', data)
}

export function generatePresigned(data) {
  return axiosApi.put('/api/user/auth/generate-presign-url', data)
}

export function logout() {
  return axiosApi.post('/api/user/auth/logout')
}

export function checkExistUser(data) {
  return axiosApi.post('/user/check-exist/v1', data)
}

export function sendOtp(data) {
  return axiosApi.post('/user/send-otp/v1', data)
}

export function verifyOTP(data) {
  return axiosApi.post('/user/verify-otp/v1', data)
}

export function signup(data) {
  return axiosApi.post('/user/register/v1', data)
}
