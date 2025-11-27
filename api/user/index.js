import axiosApi from '@/shared/lib/axios'

export async function getUserprofile() {
  return axiosApi.get('/user/details/v1')
}
export async function updateUserProfile(data) {
  return axiosApi.put('/user/update-profile/v1', data)
}
export async function updateTwoFactorAuth(data) {
  return axiosApi.put('/user/settings/two-factor/v1', data)
}
export async function linkParent(iParentId) {
  return axiosApi.post('/user/parents/link/v1', iParentId)
}
export async function updateNotificationPreference(data) {
  return axiosApi.put('/user/settings/notification-preference/v1', data)
}
export async function unLinkParent(iParentId) {
  return axiosApi.delete(`/user/parents/${iParentId}/unlink/v1`)
}
export async function getListParent(iParentId) {
  return axiosApi.get(`/user/parents/list/v1`)
}
export async function getGradList(params) {
  return axiosApi.get(`/user/grades/v1`, { params })
}
export async function updatePassword(data) {
  return axiosApi.post('/user/change-password/v1', data)
}
export async function trackVideoWatch(data) {
  return axiosApi.post('/user/videos/watch/v1', data)
}

export async function getWatchHistory(params) {
  return axiosApi.get('/user/videos/watch-history/v1', { params })
}
