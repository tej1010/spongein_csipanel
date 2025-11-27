import React from 'react'

function WeeklyProgress() {
  const days = [
    { label: 'Mon', percent: 0, color: 'bg-yellow' },
    { label: 'Tue', percent: 0, color: 'bg-yellow' },
    { label: 'Wed', percent: 0, color: 'bg-yellow' },
    { label: 'Thu', percent: 0, color: 'bg-yellow' },
    { label: 'Fri', percent: 0, color: 'bg-yellow' },
    { label: 'Sat', percent: 0, color: 'bg-yellow' },
    { label: 'Sun', percent: 0, color: 'bg-yellow' }
  ]
  return (
        <div className='p-6 mxs:p-4 bg-neutral-100 border border-neutral-200 rounded-2xl mb-9 mxs:mb-5'>
            <div className='flex items-center justify-between mb-4'>
                <h2 className='text-base mxs:text-sm font-bold text-neutral-950'>Weekly Progress</h2>
                {/* <p className='text-sm mxs:text-xs text-neutral-800'> <span className='text-yellow font-semibold'>+12% </span> from last week</p> */}
            </div>
            <div className='flex gap-5 mxs:gap-1.5 flex-wrap'>
                {days.map((day, idx) => (
                    <div key={day.label} className='w-[calc(100%/7-20px)] mxs:w-[calc(100%/7-6px)]'>
                        <div className='bg-neutral-300 rounded-lg mxs:rounded-sm h-[128px] mxs:h-8 w-full relative overflow-hidden '>
                            <div
                                className={`absolute bottom-0 left-0 ${day.color} rounded-lg mxs:rounded-sm w-full`}
                                style={{ height: `${day.percent}%` }}
                            ></div>
                        </div>
                        <p className='text-neutral-900 text-sm mxs:text-xs text-center mt-2'>{day.label}</p>
                    </div>
                ))}
            </div>
            <div className='grid grid-cols-4 gap-6 mxs:gap-2 mt-5 mxs:mt-4'>
                {[
                  { label: 'Total Hours', value: '0' },
                  { label: 'Lessons Completed', value: '0' },
                  { label: 'Quizzes Passed', value: '0' },
                  { label: 'Avg. Score', value: '0%' }
                ].map((stat) => (
                    <div key={stat.label} className='bg-neutral-200 rounded-xl p-4 mxs:py-3 mxs:px-2 h-fit'>
                        <h3 className='text-sm mxs:text-[10px]/[12px] font-normal text-neutral-800'>{stat.label}</h3>
                        <p className='text-2xl mxs:text-xs font-bold text-[#F3F4F6] mt-2 mxs:mt-1'>{stat.value}</p>
                    </div>
                ))}
            </div>
        </div>
  )
}

export default WeeklyProgress
