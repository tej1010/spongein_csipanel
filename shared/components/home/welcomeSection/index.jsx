// import IconAnnouncement from '@/shared/icon/anouncement'
// import IconClose from '@/shared/icon/close'
import React from 'react'

function WelcomeSection() {
  // const [isClosed, setIsClosed] = useState(false)

  // function handleClose() {
  //   setIsClosed(true)
  // }

  return (
        <div className='pb-8 mxs:pb-5'>
            <div className='flex items-center justify-between'>
                <div className='flex-grow'>
                    <h1 className='text-[28px]/[36px] mxs:text-base font-bold text-[#F3F4F6]'>Welcome to Your Learning Journey!</h1>
                    <p className='text-base mxs:text-xs mt-1 mxs:mt-0.5'>Let’s explore courses, track your progress, and make every study session count.</p>
                </div>
                {/* <div className='inline-flex items-center gap-2 bg-neutral-100 rounded-full px-3 py-1.5'>
                    <span className='bg-sky rounded-full p-[3px] w-6 h-6 flex items-center justify-center text-xs'>🔥</span>
                    <div>
                        <p className='text-[10px] text-neutral-700'>Learning Streak</p>
                        <p className='text-neutral-950 text-[9px] font-semibold mt-0.5'>5 Days</p>
                    </div>
                </div> */}
            </div>
           {/* {!isClosed &&
             <div className='py-4 px-6 mxs:px-5 rounded-lg flex items-center justify-between gap-4 mt-6 mxs:mt-5 bg-highlightGradient '>
             <div className='flex items-center gap-3'>
                 <span className='w-6 h-6 block text-primary-900 '><IconAnnouncement/></span>
                 <p className='text-base mxs:text-sm font-medium text-neutral-900 '>New Science Crash Course for Term 3 now available!</p>
             </div>
             <button className='text-neutral-50 w-5 h-5' onClick={handleClose}><IconClose/></button>
         </div>
           } */}
        </div>
  )
}

export default WelcomeSection
