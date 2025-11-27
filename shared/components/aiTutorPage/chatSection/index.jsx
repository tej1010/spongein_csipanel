import React, { useEffect, useRef } from 'react'
import IconMic from '@/shared/icon/mic'
import IconSend from '@/shared/icon/send'
import MyImage from '@/shared/ui/myImage'
import IconRobort from '@/shared/icon/robort'
import propTypes from 'prop-types'
import { useUserData } from '@/shared/hooks/useUserData'
import NoProfile from '@/assets/images/no-profile.svg'
import { getImageUrl } from '@/shared/utils'
import { useSearchParams } from 'next/navigation'
import ChatMessageSkeleton from './skaltonChat'

function ChatSection({ oldChatData, isGettingConversationById, isAiThinking, setisAiThinking, isConnected, isLoading, setTaskInput, handleTalk, taskInput, toggleListening, chatMessages, isAiSpeaking }) {
  const { userData } = useUserData()
  const messagesEndRef = useRef(null)
  const searchParams = useSearchParams()
  const chatId = searchParams?.get('chatId')
  // const [aiMessages, setAiMessages] = useState([])

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  function handleTextMessage() {
    handleTalk()
    setisAiThinking(true)
    // createConversationFunc(taskInput)
  }

  return (
    <div className='flex-grow mxsm:w-full'>

      <div className='bg-neutral-50 mxsm:bg-transparent h-[calc(100vh-191px)] mxsm:w-full mxsm:h-[calc(100vh-351px)] overflow-y-auto p-4 mxsm:pt-0 space-y-2'>
        {/* Messages in chronological order */}
        {isGettingConversationById && <ChatMessageSkeleton count={3} forUser={true} /> }
        {!oldChatData?.length && !isGettingConversationById ? chatMessages?.map((message) => (
            <div key={message?.id}>
              {message?.sender === 'U' ? (
                // User Message
                <div className='pl-20 sm:pl-16 mxs:pl-10'>
                  <div className='flex items-start gap-3'>
                    <div className='p-3 bg-neutral-100 rounded-lg text-sm text-white flex-grow'>
                      {message?.text}
                    </div>
                    <MyImage src={userData?.user?.sImage ? getImageUrl(userData?.user?.sImage) : NoProfile} alt={userData?.user?.sName || 'User'} width={36} height={36} className='w-9 h-9 rounded-full object-cover flex-shrink-0' />
                  </div>
                  <span className='text-xs text-neutral'>{message?.timestamp}</span>
                </div>
              ) : (
                // AI Message
                <div className='pr-20 sm:pr-16 mxs:pr-10'>
                  <div className='flex items-start gap-3'>
                    <span className='w-9 h-9 flex items-center justify-center bg-neutral-200 rounded-full p-2 text-primary flex-shrink-0'>
                      <IconRobort />
                    </span>
                    <div className='flex flex-col items-start justify-start'>
                      <div className='p-3 bg-neutral-100 rounded-lg text-sm text-white flex-grow space-y-4'>
                        {message?.text}
                      </div>
                      <span className='text-xs text-left mt-1.5'>{message?.timestamp}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
        )) : oldChatData?.map((message) => (
            <div key={message?._id}>
              {message?.eSenderType === 'U' ? (
                // User Message
                <div className='pl-20 sm:pl-16 mxs:pl-10'>
                  <div className='flex items-start gap-3'>
                    <div className='p-3 bg-neutral-100 rounded-lg text-sm text-white flex-grow'>
                      {message?.sMessage}
                    </div>
                    <MyImage src={userData?.user?.sImage ? getImageUrl(userData?.user?.sImage) : NoProfile} alt={userData?.user?.sName || 'User'} width={36} height={36} className='w-9 h-9 rounded-full object-cover flex-shrink-0' />
                  </div>
                  <span className='text-xs text-neutral'>{new Date(message?.dCreatedAt).toLocaleTimeString()}</span>
                </div>
              ) : (
                // AI Message
                <div className='pr-20 sm:pr-16 mxs:pr-10'>
                  <div className='flex items-start gap-3'>
                    <span className='w-9 h-9 flex items-center justify-center bg-neutral-200 rounded-full p-2 text-primary flex-shrink-0'>
                      <IconRobort />
                    </span>
                    <div className='flex flex-col items-start justify-start'>
                      <div className='p-3 bg-neutral-100 rounded-lg text-sm text-white flex-grow space-y-4'>
                        {message?.sMessage}
                      </div>
                      <span className='text-xs text-left mt-1.5'>{new Date(message?.dCreatedAt).toLocaleTimeString()}</span>
                      </div>
                  </div>
                </div>
              )}
            </div>
        ))}

        {/* AI is thinking indicator - only show once at the end */}
        {isAiThinking && (
          <div className='pr-20 sm:pr-16 mxs:pr-10'>
            <div className='flex items-start gap-3'>
              <span className='w-9 h-9 flex items-center justify-center bg-neutral-200 rounded-full p-2 text-primary flex-shrink-0'>
                <IconRobort />
              </span>
              <div className='p-3 bg-neutral-100 rounded-lg text-sm text-white flex-grow'>
                <div className='flex items-center gap-2'>
                  <div className='flex items-center gap-1'>
                    <span className='w-1.5 h-1.5 rounded-full bg-primary animate-pulse' style={{ animationDelay: '0s' }}></span>
                    <span className='w-1.5 h-1.5 rounded-full bg-primary animate-pulse' style={{ animationDelay: '0.2s' }}></span>
                    <span className='w-1.5 h-1.5 rounded-full bg-primary animate-pulse' style={{ animationDelay: '0.4s' }}></span>
                  </div>
                  AI is thinking
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Auto-scroll anchor */}
        <div ref={messagesEndRef} />
      </div>
      {!chatId ? <div className='bg-neutral-80 border-t flex items-center gap-3 p-4 border-neutral-200'>
       <div className='flex-grow relative'>
         <input type="text" value={taskInput} onChange={(e) => setTaskInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && taskInput.trim() && !isAiThinking && !isAiSpeaking && handleTalk()} disabled={isAiThinking || isAiSpeaking} className=' bg-neutral-50 rounded-3xl pl-3 pr-10 py-[11px] w-full text-xs text-neutral-950 placeholder:text-neutral-950 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed' placeholder={isAiThinking ? 'AI is thinking...' : 'Type your question here...'} />
         <button className='w-5 h-5 block absolute top-2/4 -translate-y-2/4 text-neutral-800 disabled:text-neutral-400 right-3 disabled:opacity-50 disabled:cursor-not-allowed'
          disabled={isLoading || isAiSpeaking || isAiThinking || !isConnected} onClick={toggleListening}><IconMic /></button>
       </div>
       <button className='w-10 h-10 bg-primary rounded-full text-white p-3 block disabled:opacity-50 disabled:cursor-not-allowed' onClick={handleTextMessage}
        disabled={!taskInput.trim() || isLoading || !isConnected || isAiThinking}><IconSend /></button>
     </div> : <div className='bg-neutral-80 border-t items-center justify-center gap-3 p-4 min-h-[73px] border-neutral-200 text-center'>
      <p className='text-lg text-neutral'>This chat is closed. Start a new chat to continue.</p>
    </div>}

    </div>
  )
}

export default ChatSection

ChatSection.propTypes = {
  setTaskInput: propTypes.func.isRequired,
  handleTalk: propTypes.func.isRequired,
  taskInput: propTypes.string.isRequired,
  isConnected: propTypes.bool.isRequired,
  isLoading: propTypes.bool.isRequired,
  toggleListening: propTypes.func.isRequired,
  chatMessages: propTypes.array.isRequired,
  isAiThinking: propTypes.bool.isRequired,
  setisAiThinking: propTypes.func.isRequired,
  oldChatData: propTypes.array.isRequired,
  isAiSpeaking: propTypes.bool.isRequired,
  isGettingConversationById: propTypes.bool.isRequired
}
