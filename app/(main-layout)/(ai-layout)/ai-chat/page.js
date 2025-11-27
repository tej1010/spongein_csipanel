import { Suspense } from 'react'
import AiChatContent from "@/shared/components/aiTutorPage/aiChat"
import { PageLoader } from '@/shared/ui/loaders'

function Page() {
  return (
    <Suspense fallback={<PageLoader />}>
      <AiChatContent />
    </Suspense>
  )
}

export default Page
