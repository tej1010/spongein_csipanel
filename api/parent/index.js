import axiosApi from '@/shared/lib/axios'

export const getParentChildren = async (params = {}) => {
  const res = await axiosApi.get('/user/parent/children/v1', { params })
  return res?.data?.data?.results || []
}

export const updateParentChild = async (childId, data) => {
  return axiosApi.put(`/user/parent/update-child/${childId}/v1`, data)
}

export const addParentChild = async (data) => {
  return axiosApi.post('/user/parent/add-child/v1', data)
}

export const getSchoolsData = async () => {
  const res = await axiosApi.get('/user/schools/list/v1')
  return res?.data?.data?.schools || []
}

export const getParentRecentVideo = async (params = {}) => {
  const res = await axiosApi.get(`/user/parent/recent-video/v1`, { params })
  return res?.data?.data?.recentVideos || []
}

export const getParentAiTutorSessions = async (iChildId, params = {}) => {
  const res = await axiosApi.get(`/user/ai-tutor/child-list/${iChildId}/v1`, { params })
  return {
    results: res?.data?.data?.results || [],
    total: res?.data?.data?.total || 0
  }
}

export const getParentAiTutorConversation = async (iChildId, params = {}) => {
  const res = await axiosApi.get(`/user/ai-tutor/conversation/child-list/${iChildId}/v1`, { params })
  return {
    results: res?.data?.data?.results || [],
    total: res?.data?.data?.total || 0
  }
}

export const getParentRecentActivity = async (params = {}) => {
  return await axiosApi.get(`/user/parent/recent-activity/v1`, { params })
}
