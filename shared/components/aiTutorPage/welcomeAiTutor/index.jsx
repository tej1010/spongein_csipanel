import React from 'react'
import MyImage from '@/shared/ui/myImage'
import WelcomeImage from '@/assets/images/ai-placeholder.png'
import IconSmartLearning from '@/shared/icon/smartLearning'
import IconMic from '@/shared/icon/mic'
import IconMultiLanguage from '@/shared/icon/multiLanguage'

function WelcomeAiTutor() {
  return (
        <div className='text-center pt-20 mxsm:pt-0'>
            <div className='w-fit mx-auto border-[1.5px] border-sky rounded-full p-[15px] mxs:p-2.5 bg-neutral-200'>
                <MyImage src={WelcomeImage} alt='Welcome AI Tutor' className='mx-auto w-[208px] h-[208px] mxs:w-[139px] mxs:h-[139px] rounded-full' width={208} height={208} />
            </div>
            <h2 className='mt-8 mxs:mt-5 text-[28px]/[36px] mxs:text-xl text-neutral-950 font-semibold'>Welcome to AI Tutor</h2>
            <p className='text-lg mxs:text-sm text-neutral-700 mt-3 mxs:mt-2 max-w-[488px] mx-auto'>I&apos;m here to help you learn in your preferred language. Let&apos;s get started on your personalized learning journey!</p>
            <div className='flex items-center justify-center gap-5 mxs:gap-2'>
                <div className='text-center'>
                    <span className='w-16 h-16 mxs:w-8 mxs:h-8 p-5 mxs:p-2.5 rounded-full text-[#9333EA] bg-[#9333EA]/20 inline-block mt-5'><IconSmartLearning/></span>
                    <p className='text-sm mxs:text-xs text-neutral-600 mt-2'>Smart Learning</p>
                </div>
                <div className='text-center'>
                    <span className='w-16 h-16 mxs:w-8 mxs:h-8 p-5 mxs:p-2.5 rounded-full text-sky bg-sky/20 inline-block mt-5'><IconMic/></span>
                    <p className='text-sm mxs:text-xs text-neutral-600 mt-2'>Voice Enabled</p>
                </div>
                <div className='text-center'>
                    <span className='w-16 h-16 mxs:w-8 mxs:h-8 py-5 px-4 mxs:py-2.5 mxs:px-2 rounded-full text-primary bg-primary/20 inline-block mt-5'><IconMultiLanguage/></span>
                    <p className='text-sm mxs:text-xs text-neutral-600 mt-2'>Multi-Language</p>
                </div>
            </div>
        </div>
  )
}

export default WelcomeAiTutor
