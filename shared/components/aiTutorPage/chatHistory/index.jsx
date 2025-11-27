import React, { useEffect, useRef } from 'react'
import IconPlus from '@/shared/icon/plus'
import Button from '@/shared/ui/button'
import ChatHistoryCard from './chatHistoryCard'
import propTypes from 'prop-types'
import { historyConversation } from '@/api/aiToturial'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'

function ChatHistory({ handleStartNewChat, handleStartOldChat }) {
  const containerRef = useRef()
  const {
    data: chatHistoryList,
    onScrollBottom: handleScrollBottom,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage
  } = useGenericInfiniteQuery({
    queryKey: ['chatHistory'],
    queryFn: ({ start, limit }) => historyConversation({ start, limit }), // ✅ Accept pagination params
    getList: (data) => data?.data?.data?.results || [],
    getTotal: (data) => data?.data?.data?.total || 0,
    limit: 20
  })

  // Scroll event listener for infinite scroll
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 10) {
        handleScrollBottom()
      }
    }

    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [handleScrollBottom, fetchNextPage, hasNextPage, isFetchingNextPage])
  function handleNewChat() {
    handleStartNewChat()
  }

  return (
    <div ref={containerRef} className='max-w-[388px] min-w-[388px] md:min-w-[300px] md:max-w-[300px] py-8 px-6 h-[calc(100vh-101px)] mxsm:h-[calc(100vh-60px)] overflow-y-auto mxs:min-w-fit mxs:max-w-fit mxs:py-4 mxs:px-4 border-r border-neutral-200'>
      <Button className='w-full !font-bold mxsm:hidden' onClick={handleNewChat}><span className='w-6 h-6'><IconPlus /></span>Start New Chat</Button>
    {!chatHistoryList?.length && <p className='text-base text-neutral-700 font-medium text-center mt-4 mxsm:hidden'>Your chat history will appear here once you start chatting.</p>}
      <div className='mt-4'>
        {/* <p className='text-xs text-white'>This Week</p> */}
        <div className='mt-2 space-y-3'>
           {(Array.isArray(chatHistoryList) && chatHistoryList?.map((data) => {
             return <ChatHistoryCard key={data?._id} historyData={data} handleStartOldChat={handleStartOldChat} />
           }))}
        </div>
      </div>
      {/* <div className='mt-4'>
        <p className='text-xs text-white'>Last Week</p>
        <div className='mt-2 space-y-3'>
          <ChatHistoryCard />
          <ChatHistoryCard />
          <ChatHistoryCard />
          <ChatHistoryCard />
        </div>
      </div> */}
    </div>
  )
}

export default ChatHistory

ChatHistory.propTypes = {
  handleStartNewChat: propTypes.func.isRequired,
  handleStartOldChat: propTypes.func.isRequired
}
