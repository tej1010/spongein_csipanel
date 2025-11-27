import React from 'react'
import MyImage from '@/shared/ui/myImage'
import IconPlay from '@/shared/icon/play'
import IconClock from '@/shared/icon/clock'
import Button from '@/shared/ui/button'
import PropTypes from 'prop-types'
import IconSucess from '@/shared/icon/sucess'
import IconRefresh from '@/shared/icon/refresh'

function LearningCard({
  seo = {},
  title = "",
  subtitle = "",
  watchedDate = "",
  progress = 65,
  image = null,
  isCompleted = false
}) {
  const getStatusConfig = () => {
    if (isCompleted || parseFloat(progress) === 100) {
      return {
        icon: <IconSucess />,
        text: 'Completed',
        bgColor: 'bg-[#2196F333]',
        textColor: 'text-sky',
        progressColor: 'bg-sky'
      }
    } else {
      return {
        icon: <IconClock />,
        text: 'In Progress',
        bgColor: 'bg-[#FFC10733]',
        textColor: 'text-yellow',
        progressColor: 'bg-yellow'
      }
    }
  }

  const statusConfig = getStatusConfig()
  const finalProgress = isCompleted ? 100 : progress

  return (
        <div className='p-6 xxs:p-3.5 bg-neutral-80 flex mxs:flex-col items-start justify-between gap-4'>
            <div className='flex xxs:flex-col items-center xxs:items-start gap-4 xxs:w-full'>
                <div className='w-[192px] xxs:w-full h-[128px] xxs:h-[180px] relative flex-shrink-0 rounded-xl'>
                    <MyImage
                        className='absolute top-0 left-0 w-full h-full object-cover rounded-xl'
                        width={192}
                        height={128}
                        src={image}
                        alt={title || ''}
                    />
                    <span className='absolute left-2/4 top-2/4 -translate-x-2/4 -translate-y-2/4 text-white w-12 h-12 rounded-full bg-white/10 block p-2.5'>
                        <IconPlay />
                    </span>
                </div>
                <div>
                    <h6 className='text-base mxs:text-sm text-neutral-950 font-semibold line-clamp-1'>{title}</h6>
                    <p className='text-sm mxs:text-xs text-neutral-700 mt-2 line-clamp-1'>{subtitle}</p>
                    <p className='text-sm mxs:text-xs text-neutral-800 mt-3 line-clamp-1'>Watched on {watchedDate}</p>
                    <div className='flex items-center gap-6 mt-3'>
                        <div className='flex items-center gap-3'>
                            <div className="bg-neutral-200 rounded-full h-2 w-[120px] overflow-hidden">
                                <div
                                    className={`${statusConfig.progressColor} h-2 rounded-full`}
                                    style={{ width: `${finalProgress}%` }}
                                ></div>
                            </div>
                            <span className={`${statusConfig.textColor} text-xs font-medium`}>
                                {finalProgress}%
                            </span>
                        </div>
                        <div className={`flex items-center gap-1 w-fit ${statusConfig.bgColor} ${statusConfig.textColor} py-0.5 px-1.5 font-medium text-xs/[18px] rounded-[20px]`}>
                            <span className='w-3 h-3 block flex-shrink-0'>{statusConfig.icon}</span>
                            {statusConfig.text}
                        </div>
                    </div>
                </div>
            </div>
            {isCompleted || progress === 100 ? <>
                <Button variant='gray' className='!py-2 !px-4 !text-sm mxs:w-full' href={seo?.slug || '#'} >
                    <span className='w-4 h-4'><IconRefresh /></span>
                    Rewatch
                </Button>
            </> : <>
                <Button className='!py-2 !px-4 !text-sm mxs:w-full' href={seo?.slug || '#'} >
                    <span className='w-4 h-4'><IconPlay /></span>
                    Resume
                </Button>
            </>}
        </div>
  )
}

LearningCard.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  watchedDate: PropTypes.string,
  progress: PropTypes.number,
  image: PropTypes.any,
  isCompleted: PropTypes.bool,
  seo: PropTypes.object
}

export default LearningCard
