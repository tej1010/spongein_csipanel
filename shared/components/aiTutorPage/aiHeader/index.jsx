'use client'
import React, { useState } from 'react'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import IconClock from '@/shared/icon/clock'
import IconClose from '@/shared/icon/close'
import IconRobort from '@/shared/icon/robort'
import IconTranslate from '@/shared/icon/translate'
import Button from '@/shared/ui/button'
import IconMenu from '@/shared/icon/menu'
import ChatHistory from '../chatHistory'
import useModal from '../../modalProvider/useModal'
import EndSessionModal from '../EndSessionModal'
import propTypes from 'prop-types'
import { useSearchParams } from 'next/navigation'

function AiHeader({ sessionInfo, oldChatData, handleStartNewChat, languageName, handleCloseSession }) {
  const searchParams = useSearchParams()
  const chatId = searchParams?.get('chatId')
  const { openModal } = useModal()

  function handleEnd(handleCloseSession) {
    openModal(EndSessionModal, null, null, handleCloseSession)
  }
  const [showChatHistory, setShowChatHistory] = useState(false)

  const handleChatHistoryToggle = () => {
    setShowChatHistory(!showChatHistory)
  }

  return (
        <div className='flex min-h-[100px] mxsm:min-h-[60px] bg-neutral-50 border-b border-neutral-200 sticky top-0 z-10'>
            <div className='max-w-[388px] min-w-[388px] md:min-w-[300px] md:max-w-[300px] flex items-center gap-3 py-[30px] px-6 mxsm:py-2 mxsm:px-4 mxs:max-w-fit mxs:min-w-fit mxsm:hidden'>
                <span className='w-10 h-10 flex items-center justify-center bg-primary rounded-full p-2.5 text-white flex-shrink-0'>
                    <IconRobort />
                </span>
                <p className='text-2xl mxsm:text-xl text-neutral-950 font-medium'>AI Tutor</p>
            </div>
            <div className='flex-grow flex items-center justify-between border-l border-neutral-200 py-[19px] px-6 mxsm:py-2 mxsm:px-4 max-w-[1207px] '>
                <div className=''>
                    <p className='text-xl mxsm:text-sm font-medium text-neutral-950 line-clamp-1'>{chatId ? oldChatData?.length > 0 ? oldChatData[0]?.sMessage : 'Active Chat Session' : 'Active Chat Session'}</p>
                    <div className='flex items-center gap-3 mt-2'>
                        <p className='flex items-center gap-2 text-xs text-neutral-800'><span className='w-4 h-4'><IconTranslate /></span>{languageName}</p>
                        <p className='flex items-center gap-2 text-xs text-neutral-800'><span className='w-4 h-4 text-yellow'><IconClock /></span>
                        {sessionInfo?.oInternalSession?.dCreatedAt ? new Date(sessionInfo?.oInternalSession?.dCreatedAt).toLocaleTimeString() : oldChatData?.length > 0 ? new Date(oldChatData[0]?.dCreatedAt).toLocaleTimeString() : '00:00:00'}</p>
                    </div>
                </div>
               {!chatId && <Button onClick={() => handleEnd(handleCloseSession)} className='mxsm:hidden'><span className='w-4 h-4'><IconClose /></span> End Chat</Button>}
                <div className='mxsm:block hidden'>
                    <Menu as="div" className="relative">
                        <MenuButton className='w-8 h-8 block outline-none'><IconMenu /></MenuButton>
                        <MenuItems className='absolute right-0 top-full mt-2.5 bg-neutral-50 border border-neutral-200 w-[160px] z-40 rounded-lg shadow-lg outline-none' anchor={false}>
                            <MenuItem as="div" >
                                {!chatId &&
                                <button onClick={handleCloseSession} className="block w-full text-left px-3 py-1.5 text-sm font-medium text-neutral-950 hover:bg-primary hover:text-white rounded transition-colors">
                                    End Chat
                                </button>}
                            </MenuItem>
                            <MenuItem as="div">
                                <button onClick={handleStartNewChat} className="block w-full text-left px-3 py-1.5 text-sm font-medium text-neutral-950 hover:bg-primary hover:text-white rounded transition-colors">
                                    New Chat
                                </button>
                            </MenuItem>
                            <MenuItem as="div">
                                <button
                                    onClick={handleChatHistoryToggle}
                                    className="block w-full text-left px-3 py-1.5 text-sm font-medium text-neutral-950 hover:bg-primary hover:text-white rounded transition-colors"
                                >
                                    Chat History
                                </button>
                            </MenuItem>
                        </MenuItems>
                    </Menu>
                    {showChatHistory && (
                        <div className='fixed top-[60px] left-0 w-full bg-neutral-50 z-30 shadow-lg transition-all duration-300 ease-in-out'>
                            <ChatHistory />
                        </div>
                    )}
                </div>
            </div>
        </div>
  )
}

export default AiHeader

AiHeader.propTypes = {
  sessionInfo: propTypes.object.isRequired,
  languageName: propTypes.string.isRequired,
  handleCloseSession: propTypes.func.isRequired,
  handleStartNewChat: propTypes.func.isRequired,
  oldChatData: propTypes.array.isRequired

}
