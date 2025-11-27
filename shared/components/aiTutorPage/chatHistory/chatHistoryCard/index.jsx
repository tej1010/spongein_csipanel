import IconAngleRight from '@/shared/icon/angleRight'
import IconMessage from '@/shared/icon/message'
import React from 'react'
import propTypes from 'prop-types'
import { getDuration } from '@/shared/utils'
import { useRouter, useSearchParams } from 'next/navigation'

function ChatHistoryCard({ historyData, handleStartOldChat }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const handleOldChat = () => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('chatId', historyData?.iExternalSessionId)
    router.replace(`?${params.toString()}`)

    handleStartOldChat(historyData?.iExternalSessionId)
  }

  return (
        <div className=' relative flex items-center gap-2 py-4 pl-4 pr-11 cursor-pointer bg-neutral-80 rounded-xl' onClick={handleOldChat}>
            <span className='w-9 h-9 block flex-shrink-0 p-2 text-primary bg-[#6F0B0B4D] rounded-full'><IconMessage /></span>
            <div>
                <h6 className='text-sm text-neutral-950 font-medium line-clamp-1'>{historyData?.oConversation?.sUserText}</h6>
                <p className='text-xs text-neutral-700 mt-1 line-clamp-1'>{historyData?.oConversation?.sAIText}</p>
                <div className='flex items-center gap-1 flex-wrap mt-2.5'>
                <p className='text-[10px]/[14px] text-neutral-600'>{getDuration(historyData?.dStartedAt, historyData?.dEndedAt).includes('NaN') ? '0' : getDuration(historyData?.dStartedAt, historyData?.dEndedAt)} ago </p>
                { ' '}
                <span className='w-1 h-1 bg-neutral-600 rounded-full'></span>
                    <p className='text-[10px]/[14px] text-neutral-600'>{new Date(historyData?.dCreatedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</p>
                </div>
            </div>
            <span className=' absolute w-5 h-5 text-neutral-700 top-4 right-4'><IconAngleRight /></span>
        </div>
  )
}

export default ChatHistoryCard

ChatHistoryCard.propTypes = {
  historyData: propTypes.object.isRequired,
  handleStartOldChat: propTypes.func.isRequired

}
