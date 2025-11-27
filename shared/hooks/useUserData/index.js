import { getUserprofile } from '@/api/user'
import { authUtils } from '@/shared/lib/authToken'
import { useQuery, useQueryClient } from '@tanstack/react-query'

export function useUserData() {
  const queryClient = useQueryClient()

  function clearUserData() {
    queryClient.invalidateQueries({ queryKey: ['userDataUpdate'], refetchType: 'all' })
  }

  const { data, isPending } = useQuery({
    queryKey: ['userDataUpdate'],
    queryFn: () => (authUtils.isLoggedIn() ? getUserprofile() : null),
    enabled: !!authUtils.isLoggedIn()
  })

  return { userData: data?.data, clearUserData, isPending }
}
