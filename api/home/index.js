import axiosApi from "@/shared/lib/axios"

export async function getLearningList(params) {
  const res = await axiosApi.get(`user/learnings/v1`, { params })
  return res
}
export async function getPopularGradeItems(params) {
  const res = await axiosApi.get(`user/popular-grade/v1`, { params })
  return res
}
export async function getPopularVideos(params) {
  const res = await axiosApi.get(`user/popular-videos/v1`, { params })
  return res
}
