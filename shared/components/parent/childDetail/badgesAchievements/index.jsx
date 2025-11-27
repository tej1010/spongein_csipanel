import IconPlay from '@/shared/icon/play'
import IconTeamExplorer from '@/shared/icon/teamExplorer'
import IconTeamPlayer from '@/shared/icon/teamPlayer'
import React from 'react'

function BadgesAchievements() {
  return (
        <div className='p-6 mxs:p-4 bg-neutral-50 rounded-xl'>
            <h6 className='text-lg mxs:text-base font-medium text-neutral-950'>Badges & Achievements</h6>
            <p className='mt-4 text-base text-white'>Badges Earned</p>
            <div className='grid grid-cols-4 mxs:grid-cols-2 gap-10 mxs:gap-4 mt-2.5'>
                <div className='text-center'>
                    <span className='w-16 h-16 mxs:w-12 mxs:h-12 block mx-auto'><IconTeamPlayer /></span>
                    <p className='mt-3 text-sm text-neutral-900'>Term Explorer</p>
                    <p className='mt-1 text-xs text-neutral-600'>Yesterday</p>
                </div>
                <div className='text-center'>
                    <span className='w-16 h-16 mxs:w-12 mxs:h-12 block mx-auto'><IconTeamExplorer /></span>
                    <p className='mt-3 text-sm text-neutral-900'>Term Explorer</p>
                    <p className='mt-1 text-xs text-neutral-600'>Yesterday</p>
                </div>
                <div className='text-center'>
                    <span className='w-16 h-16 mxs:w-12 mxs:h-12 block mx-auto'><IconTeamPlayer /></span>
                    <p className='mt-3 text-sm text-neutral-900'>Term Explorer</p>
                    <p className='mt-1 text-xs text-neutral-600'>Yesterday</p>
                </div>
                <div className='text-center'>
                    <span className='w-16 h-16 mxs:w-12 mxs:h-12 block mx-auto'><IconTeamExplorer /></span>
                    <p className='mt-3 text-sm text-neutral-900'>Term Explorer</p>
                    <p className='mt-1 text-xs text-neutral-600'>Yesterday</p>
                </div>
            </div>
            <p className='text-lg mxs:text-base text-white mt-6'>Next Badge</p>
            <div className='p-4 bg-neutral-80 rounded-xl mt-3'>
                <div className='flex items-center gap-3'>
                    <span className='w-12 h-12 mxs:w-10 mxs:h-10 p-2 rounded-full text-white bg-[#A855F7]'><IconPlay /></span>
                    <div>
                        <p className='text-base mxs:text-sm text-neutral-950 font-medium'>Watched Video – English Grammar Ep.3</p>
                        <p className='mt-1 text-xs text-neutral-700'>3 days ago</p>
                    </div>
                </div>
                <div className='flex items-center gap-3 mt-4'>
                    <p className='text-sm mxs:text-xs text-neutral-700 flex-grow'>Progress</p>
                    <span className='text-sm mxs:text-xs text-sky'>15%</span>
                </div>
                <div className='relative mt-2 bg-neutral-100 h-2 rounded-full overflow-hidden'>
                    <div className=' absolute top-0 left-0 h-full bg-primary rounded-full' style={{ width: '15%' }}></div>
                </div>
                <p className='text-sm mxs:text-xs text-neutral-700 mt-2'>Almost there! Just 3 more to go!</p>
            </div>
        </div>
  )
}

export default BadgesAchievements
