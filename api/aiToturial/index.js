import axiosApi from "@/shared/lib/axios"

export const getListLanguage = (params) => {
  return axiosApi.get(`/user/ai-tutor/language/list/v1`, { params })
}
export const createSession = (body) => {
  return axiosApi.post(`/user/ai-tutor/create-session/v1`, body)
}
export const startSession = (body) => {
  return axiosApi.post(`/user/ai-tutor/start-session/v1`, body)
}
export const stopSession = (body) => {
  return axiosApi.post(`/user/ai-tutor/stop-session/v1`, body)
}
export const giveTask = (body) => {
  return axiosApi.post(`/user/ai-tutor/give-task/v1`, body)
}
export const stopTalk = (body) => {
  return axiosApi.post(`/user/ai-tutor/stop-talk/v1`, body)
}
export const historyConversation = (params) => {
  return axiosApi.get(`/user/ai-tutor/user-list/v1`, { params })
}
export const createConversation = (body) => {
  return axiosApi.post(`/user/ai-tutor/conversation/create/v1`, body)
}
export const getConversationById = (params) => {
  return axiosApi.get(`/user/ai-tutor/conversation/list/v1`, { params })
}
