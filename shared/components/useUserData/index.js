// import { getUserProfile } from '@/api/user/user.query'
// import { authUtils } from '@/shared/lib/authToken'
import { useQueryClient } from '@tanstack/react-query'

export function useUserData() {
  const queryClient = useQueryClient()

  function clearUserData() {
    queryClient.invalidateQueries({ queryKey: ['userDataUpdate'], refetchType: 'all' })
  }

  // const { data, isPending } = useQuery({
  //   queryKey: ['userDataUpdate'],
  //   queryFn: () => (authUtils.isLoggedIn() ? getUserProfile() : null)
  // })

  return {
    // userData: data?.data,
    clearUserData
    // isPending
  }
}
