import { useQuery } from '@tanstack/react-query'
import { getLearningList, getPopularGradeItems, getPopularVideos } from '@/api/home'
import AuthLearning from './authLearning'
import PopularVideos from './popularVideos'
import { useAuth } from '@/shared/context/auth-context'

function LearningLibrary() {
  const { isAuthenticated } = useAuth()
  const { data: learningList, isFetching: isFetchingLearningList } = useQuery({
    queryKey: ['learningList', isAuthenticated],
    queryFn: () => getLearningList({ limit: 4 }),
    enabled: !!isAuthenticated
  })
  const { data: popularGradeItems, isFetching: isFetchingPopularGradeItems } = useQuery({
    queryKey: ['popularGradeItems', isAuthenticated],
    queryFn: () => getPopularGradeItems({ limit: 4 }),
    enabled: !!isAuthenticated
  })
  const { data: popularVideos, isFetching: isFetchingPopularVideos } = useQuery({
    queryKey: ['popularVideos', isAuthenticated],
    queryFn: () => getPopularVideos({ limit: 8 }),
    enabled: !isAuthenticated
  })

  return (
    <>
    {isAuthenticated ? <AuthLearning learningList={learningList?.data?.myLearning || []} isFetching={isFetchingPopularGradeItems || isFetchingLearningList}
    popularGradeItems={popularGradeItems?.data?.popularInGrade || []} /> : <PopularVideos popularVideos={popularVideos?.data?.popularVideos || []}
    isFetching={isFetchingPopularVideos } />}
    </>

  )
}

export default LearningLibrary
