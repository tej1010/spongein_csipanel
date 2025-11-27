import axiosApi from "@/shared/lib/axios"

export async function addCommentVideo(data) {
  const res = await axiosApi.post(`user/video/comment/add/v1`, data)
  return res
}

export async function addLikeComment(id) {
  const res = await axiosApi.post(`/user/video/comment/${id}/like/v1`)
  return res
}

export const getCommentList = async (params) => {
  const res = await axiosApi.get('/user/video/comments/v1', { params })
  return res?.data?.data || []
}

export const getCommentReplyList = async (commentId, params) => {
  const res = await axiosApi.get(`user/video/comment/${commentId}/replies`, { params })
  return res
}

export const deleteComment = async (id) => {
  const res = await axiosApi.delete(`/user/video/comment/${id}/v1`)
  return res
}
