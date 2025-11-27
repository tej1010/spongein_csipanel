import axiosApi from '@/shared/lib/axios'

export async function getBannerList(payload = {}) {
  const res = await axiosApi.get('/user/banners/v1', { params: payload })
  return res?.data?.data?.results
}

export async function getFeatureGradeList(params = {}) {
  const res = await axiosApi.get('/user/grades/feature/v1', { params })
  return res?.data?.data
}

export async function getFeatureSubjectList(params) {
  const res = await axiosApi.get('/user/subjects/v1', { params })
  return res?.data?.data
}

export async function getGradById(id) {
  const res = await axiosApi.get(`/user/grade/${id}/v1`)
  return res
}

export async function getExploreList() {
  const res = await axiosApi.get('/user/explore/v1')
  return res?.data?.data?.grades || []
}

export async function getVideoList(params) {
  const res = await axiosApi.get(`/user/videos/v1`, { params })
  return res
}

export async function getVideoDetailById(id) {
  const res = await axiosApi.get(`/user/video/${id}/detail/v1`)
  return res?.data?.data?.video || {}
}

export async function getVideoById(id) {
  const res = await axiosApi.get(`/user/video/${id}/v1`)
  return res?.data?.data?.video || {}
}

export async function getSubjectById(id) {
  const res = await axiosApi.get(`/user/subject/${id}/v1`)
  return res
}

export async function getTermList(params) {
  const res = await axiosApi.get(`/user/terms/v1`, { params })
  return res
}

export async function addToFavorite(params) {
  const res = await axiosApi.post(`user/bookmark/add/v1`, params)
  return res
}

export async function removeFromFavorite(body) {
  const res = await axiosApi.post(`user/bookmark/remove/v1`, body)
  return res
}

export async function getCourseList(params) {
  const res = await axiosApi.get(`/user/course/detail/v1`, { params })
  return res
}

export async function getBookmarkList(params) {
  const res = await axiosApi.get(`/user/bookmarks/v1`, { params })
  return res
}
