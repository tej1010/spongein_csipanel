import axiosApi from "@/shared/lib/axios"

export const generatePresigned = async (input) => {
  return await axiosApi.post("/user/signed-url/v1", input)
}
export const getSeoBySlug = (param) => {
  return axiosApi.get("/get-seos-by-slug/v1", { params: param })
}
export const seoList = (param) => {
  return axiosApi.get("/seos-list/v1", { params: param })
}
