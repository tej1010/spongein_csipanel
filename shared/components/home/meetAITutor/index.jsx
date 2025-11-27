import React from 'react'
import IconRobort from '@/shared/icon/robort'
import MyImage from '@/shared/ui/myImage'
import TutorImage from '@/assets/images/ai-tutor.jpg'
import IconSucess from '@/shared/icon/sucess'
import Button from '@/shared/ui/button'
import IconChat from '@/shared/icon/chat'
import { useAuth } from '@/shared/context/auth-context'
import { useRouter } from 'next/navigation'
import allRoutes from '@/shared/lib/allRoutes'

const tutorHelpItems = [
  { text: 'Personalized study plans' },
  { text: 'Answering questions' },
  { text: 'Course recommendations' }
]

function MeetAITutor() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()

  const handleRedirect = () => {
    if (!isAuthenticated) {
      router.push(allRoutes?.login)
    } else {
      router.push(allRoutes?.aiTutor)
    }
  }

  return (
        <div className='p-6 mxs:p-4 bg-neutral-100 border border-neutral-200 rounded-2xl'>
            <div className='flex items-center'>
                <span className='w-12 h-12 flex items-center justify-center bg-primary rounded-full p-2.5 text-white flex-shrink-0'>
                    <IconRobort />
                </span>
                <div className='ml-3'>
                    <h3 className='text-base mxs:text-sm font-bold text-neutral-950'>Meet your AI Tutor</h3>
                    <p className='text-sm mxs:text-xs font-medium text-neutral-700 mt-1'>Not sure what to study? Ask me!</p>
                </div>
            </div>
            <MyImage src={TutorImage} className='rounded-lg mt-6 w-full h-[164px] mxsm:text-[140px]' alt='AI Tutor' width={400} height={164}/>
            <div className='mt-6'>
                <p className='text-neutral-900 text-sm font-medium mb-3'>I can help you with:</p>
                {tutorHelpItems.map((item, idx) => (
                  <div key={idx} className='flex items-start gap-1.5 mt-2'>
                    <span className='w-5 h-5 block flex-shrink-0 text-[#00FFAA]'>
                      <IconSucess />
                    </span>
                    <p className='text-sm text-neutral-950'>{item.text}</p>
                  </div>
                ))}
            </div>
            <Button variant='redGradient' className='mt-6 w-full' onClick={handleRedirect}><span className='w-4 h-4 block'><IconChat /></span> Start Session</Button>
        </div>
  )
}

export default MeetAITutor
