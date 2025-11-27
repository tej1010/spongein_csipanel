import axiosApi from "@/shared/lib/axios"

export const getSchoolStudents = async (params = {}) => {
  return await axiosApi.get('/user/school/students/v1', { params })
}

export const addSchoolStudent = async (data) => {
  return await axiosApi.post('/user/school/add-student/v1', data)
}

export const updateSchoolStudent = async (studentId, data) => {
  return await axiosApi.put(`/user/school/update-student/${studentId}/v1`, { studentId, data })
}

export const bulkAddSchoolStudents = async (data) => {
  return await axiosApi.post('/user/school/bulk-add-students/v1', data)
}

export const updateSchoolStudentStatus = async (studentId, status) => {
  return await axiosApi.post(`/user/school/student/${studentId}/${status}/v1`, { status, studentId })
}

export const getSchoolRecentActivity = async (params = {}) => {
  return await axiosApi.get('/user/school/recent-activity/v1', { params })
}

export const getSchoolRecentVideos = async (params = {}) => {
  return await axiosApi.get('/user/school/recent-video/v1', { params })
}

export const getSchoolCompletedCourses = async () => {
  return await axiosApi.get('/user/school/completed-courses/v1')
}

export const deleteSchoolStudent = async (id) => {
  return await axiosApi.delete(`/user/school/student/${id}/v1`)
}
