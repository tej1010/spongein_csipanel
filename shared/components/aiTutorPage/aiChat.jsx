'use client'
import React, { useEffect, useRef, useState } from 'react'
import ChatHistory from '@/shared/components/aiTutorPage/chatHistory'
import IconTranslate from '@/shared/icon/translate'
import IconVolume from '@/shared/icon/volume'
import IconVolumeMute from '@/shared/icon/volumeMute'
import ChatSection from '@/shared/components/aiTutorPage/chatSection'
import AiHeader from '@/shared/components/aiTutorPage/aiHeader'
import WelcomeImage from '@/assets/images/ai-placeholder.png'
import { Room, RoomEvent } from 'livekit-client'
import { useSearchParams } from 'next/navigation'
import { disconnectReasons, getWsUrl } from '@/shared/constant'
import { showToaster } from '../toaster/helper'
import {
  createSession,
  startSession,
  giveTask,
  stopSession,
  createConversation,
  getConversationById
} from '@/api/aiToturial'
import { useMutation } from '@tanstack/react-query'
import MyImage from '@/shared/ui/myImage'

export default function AiChatContent() {
  const searchParams = useSearchParams()
  const querySearchParams = new URLSearchParams(searchParams.toString())
  const languageId = searchParams?.get('language')
  const languageName = searchParams?.get('languageName')
  const chatId = searchParams?.get('chatId')
  const [isMuted, setIsMuted] = useState(false)
  const [isAiSpeaking, setIsAiSpeaking] = useState(false)
  const [isAiThinking, setisAiThinking] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [sessionInfo, setSessionInfo] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [taskInput, setTaskInput] = useState('')
  const [isVideoLoading, setIsVideoLoading] = useState(true)
  const [videoError, setVideoError] = useState('')
  // eslint-disable-next-line no-unused-vars
  const [dataMessage, setDataMessage] = useState([])
  const webSocketRef = useRef(null)
  const recognitionRef = useRef(null)
  const isListeningRef = useRef(false)
  const [oldChatData, setOldChatData] = useState([])
  const isAiMessageEnded = useRef(false)
  const [chatMessages, setChatMessages] = useState([])

  const mediaElementRef = useRef(null)
  const roomRef = useRef(null)
  const { mutate: createSessionFunc } = useMutation({
    mutationKey: ['createSession'],
    mutationFn: (id) => createSession({ iLanguageId: id }),
    onSuccess: async ({ data }) => {
      const sessionData = data?.data
      setSessionInfo(sessionData)
      if (!setupLiveKitRoom()) {
        throw new Error("LiveKit setup failed")
      }
      await roomRef.current.prepareConnection(
        sessionData.url,
        sessionData.access_token
      )
      connectWebSocket(sessionData.session_id, sessionData.session_token)
      startSessionFunc({
        iSessionId: sessionData.session_id
      }, {
        onSuccess: async () => {
          await roomRef.current.connect(sessionData.url, sessionData.access_token)
          setIsConnected(true)
        }
      })
    },
    onError: (error) => {
      handleApiError(error, "Create session")
    },
    enabled: !!languageId && !chatId
  })
  const { mutate: createConversationFunc } = useMutation({
    mutationKey: ['createConversation'],
    mutationFn: (message) => createConversation({ iSessionId: sessionInfo.session_id, sMessage: message }),
    onSuccess: (data) => {
      addChatMessage(data?.data?.data?.sMessage, 'A')
      setisAiThinking(false)
    }
  })
  const addChatMessage = (message, sender = 'U') => {
    const newMessage = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text: message,
      sender,
      timestamp: new Date().toLocaleTimeString()
    }
    setChatMessages(prev => [...prev, newMessage])
  }

  const { mutate: startSessionFunc } = useMutation({
    mutationKey: ['startSession'],
    mutationFn: (data) => startSession(data),
    onSuccess: (data) => {
      showToaster({ msg: "Session started successfully!", eType: 's' })
    },
    onError: (error) => {
      handleApiError(error, "Start session")
    }
  })

  const { mutate: sendMessageFunc } = useMutation({
    mutationKey: ['sendMessage'],
    mutationFn: (data) => giveTask(data),
    onError: (error) => {
      handleApiError(error, "Send message")
    }
  })

  const { mutate: stopSessionFunc } = useMutation({
    mutationKey: ['stopSession'],
    mutationFn: (data) => stopSession(data),
    onSuccess: () => {
      showToaster({ msg: "Session stopped successfully!", eType: 's' })
    },
    onError: (error) => {
      handleApiError(error, "Stop session")
    }
  })
  const { mutate: getConversationByIdFunc, isPending: isGettingConversationById } = useMutation({
    mutationKey: ['getConversationById'],
    mutationFn: (data) => getConversationById(data),
    onSuccess: (data) => {
      setOldChatData(data?.data?.data?.results)
    }
  })

  // API Error Handler with showToaster
  const handleApiError = (error, operation) => {
    const msg = error.response?.data?.error || error.message || 'Unknown error'
    showToaster({ msg: `${operation} failed: ${msg}`, eType: 'e' })
    throw new Error(msg)
  }

  // Helper function to update status

  // Start session
  const handleStartSession = async () => {
    try {
      setIsLoading(true)
      setIsVideoLoading(true)
      setVideoError('')
      createSessionFunc(languageId, {})
    } catch (err) {
      showToaster({ msg: "Session start failed", eType: 'e' })
    } finally {
      setIsLoading(false)
    }
  }

  const setupLiveKitRoom = () => {
    try {
      // Create a new LiveKit Room instance
      const room = new Room({
        adaptiveStream: true,
        dynacast: true,
        videoCaptureDefaults: {
          resolution: { width: 720, height: 720 }
        },
        audioConfiguration: {
          autoGainControl: true,
          echoCancellation: true,
          noiseSuppression: true
        }
      })

      room.on(RoomEvent.Connected, () => {
        showToaster({ msg: "Connected to LiveKit", eType: 's' })
      })

      room.on(RoomEvent.TrackSubscribed, (track, participant) => {
        if (track.kind === "video") {
          track.attach(mediaElementRef.current)
          // Remove poster when video track is attached
          if (mediaElementRef.current) {
            mediaElementRef.current.poster = ''
          }
        } else if (track.kind === "audio") {
          // For audio tracks, we need to create an audio element or attach to video
          track.attach(mediaElementRef.current)
          // Ensure audio is not muted by default
          if (mediaElementRef.current) {
            mediaElementRef.current.muted = isMuted
          }
        }
      })

      room.on(RoomEvent.TrackUnsubscribed, (track, participant) => {
      })

      room.on(RoomEvent.Disconnected, (reason) => {
        setIsConnected(false)
        setIsListening(false)
        setSessionInfo(null)
        setIsConnected(false)
        setIsVideoLoading(true)
        showToaster({ msg: disconnectReasons[reason], eType: 'e' })
      })

      room.on(RoomEvent.ConnectionStateChanged, (state) => {
      })

      room.on(RoomEvent.DataReceived, (payload, participant) => {
        const dataMessageAi = new TextDecoder().decode(payload)
        const processedData = JSON.parse(dataMessageAi)
        if (processedData.type === 'avatar_talking_message') {
          setIsAiSpeaking(true)
          stopContinuousListening()
        } else if (processedData.type === 'avatar_stop_talking') {
          setIsAiSpeaking(false)
          startContinuousListening()
        }

        if (processedData.type === 'avatar_start_message') {
          setisAiThinking(true)
          // 🎤 Stop listening while AI is speaking
        }

        if (participant.identity === 'heygen') {
          if (processedData.type === 'avatar_end_message') {
            setDataMessage((prev) => {
              async function handleAiMessageEnded() {
                const result = prev.slice(1).filter(Boolean).join(' ')
                if (isAiMessageEnded.current) {
                  isAiMessageEnded.current = false
                  await Promise.resolve(createConversationFunc(result))
                  return []
                }
              }
              handleAiMessageEnded()
              setisAiThinking(false)
              return []
            })
          } else {
            setDataMessage(prev => [...prev, processedData?.message])
          }
        }
      })

      roomRef.current = room
      return true
    } catch (error) {
      showToaster({ msg: 'LiveKit setup failed', eType: 'e' })
      return false
    }
  }
  const connectWebSocket = (sessionId, sessionToken) => {
    const params = new URLSearchParams({
      session_id: sessionId,
      session_token: sessionToken,
      silence_response: false
    })

    const wsUrl = getWsUrl(params)

    const ws = new window.WebSocket(wsUrl)
    webSocketRef.current = ws

    ws.addEventListener("open", () => {
      ws.send(JSON.stringify({ type: "ping", message: "test" }))
    })

    ws.addEventListener("message", (event) => {
    })

    ws.addEventListener("error", (err) => {
      console.error("❌ WS error:", err)
    })

    ws.addEventListener("close", (event) => {
      console.warn("⚠️ WS closed:", event.code, event.reason)
    })
  }

  useEffect(() => {
    if (sessionInfo?.session_id && !webSocketRef.current) {
      connectWebSocket(sessionInfo?.session_id, sessionInfo?.session_token)
      setupLiveKitRoom()
    }
  }, [sessionInfo?.session_id])

  const hasFirstTime = useRef(false)

  useEffect(() => {
    if (languageId && languageName && !chatId && !isConnected && !hasFirstTime.current) {
      hasFirstTime.current = true
      handleStartSession()
    } else if (chatId) {
      handleStartOldChat(chatId)
    }
  }, [languageId, languageName, chatId])
  // Update video muted state when isMuted changes
  useEffect(() => {
    if (mediaElementRef.current) {
      mediaElementRef.current.muted = isMuted
    }
  }, [isMuted])

  // Video event listeners for loading states
  useEffect(() => {
    const videoElement = mediaElementRef.current
    if (!videoElement) return

    const handleCanPlay = () => {
      setIsVideoLoading(false)
      setVideoError('')
      // Remove poster when video can play
      if (mediaElementRef.current) {
        mediaElementRef.current.poster = ''
      }
    }

    const handlePlaying = () => {
      setIsVideoLoading(false)
      setVideoError('')
      // Remove poster when video starts playing
      if (mediaElementRef.current) {
        mediaElementRef.current.poster = ''
      }
    }

    const handleError = () => {
      setIsVideoLoading(false)
      setVideoError('Failed to load video stream')
    }

    const handleLoadStart = () => {
      setIsVideoLoading(true)
      setVideoError('')
    }

    videoElement.addEventListener('canplay', handleCanPlay)
    videoElement.addEventListener('playing', handlePlaying)
    videoElement.addEventListener('error', handleError)
    videoElement.addEventListener('loadstart', handleLoadStart)

    return () => {
      videoElement.removeEventListener('canplay', handleCanPlay)
      videoElement.removeEventListener('playing', handlePlaying)
      videoElement.removeEventListener('error', handleError)
      videoElement.removeEventListener('loadstart', handleLoadStart)
    }
  }, [isConnected])

  // Send text message to AI tutor
  const sendTextMessage = async (text, type = "talk") => {
    if (!sessionInfo) {
      showToaster({ msg: "No active session", eType: 'e' })
      return
    }

    if (!text.trim()) return

    try {
      showToaster({ msg: "Sending message...", eType: 's' })
      addChatMessage(text, 'U')
      setisAiThinking(true) // Show thinking indicator when user sends message
      isAiMessageEnded.current = true
      sendMessageFunc({
        iSessionId: sessionInfo.session_id,
        sText: text
      })
    } catch (err) {
      handleApiError(err, "Send message")
    }
  }

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted)
    // Update video element muted property
    if (mediaElementRef.current) {
      mediaElementRef.current.muted = !isMuted
    }
  }

  // Speech Recognition Functions
  const initSpeechRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      showToaster({ msg: "Speech recognition not supported in this browser.", eType: 'e' })
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "en-US"

    recognition.onstart = () => {
    }

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      if (transcript.trim()) {
        sendTextMessage(transcript)
      }
    }

    recognition.onerror = (event) => {
      if (event.error === 'audio-capture') {
        if (!isListeningRef.current) return
        showToaster({ msg: "No microphone available or permission denied.", eType: 'e' })
        isListeningRef.current = false
        recognition.stop()
        return
      } else {
        console.error('Speech recognition error:', event.error)
      }
      if (isListeningRef.current) {
        recognition.stop()
      }
    }

    recognition.onend = () => {
      if (isListeningRef.current) {
        try {
          recognition.start()
        } catch (err) {
          console.error("Restart error:", err)
        }
      }
    }

    recognitionRef.current = recognition
  }

  const startContinuousListening = () => {
    if (!recognitionRef.current) initSpeechRecognition()
    if (isListeningRef.current) return
    isListeningRef.current = true
    setIsListening(true)
    try {
      recognitionRef.current.start()
    } catch (err) {
      console.error("Start error:", err)
    }
  }

  const stopContinuousListening = () => {
    isListeningRef.current = false
    setIsListening(false)
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (err) {
        console.error("Stop error:", err)
      }
    }
  }

  const toggleListening = () => {
    if (isListening) {
      stopContinuousListening()
    } else if (!isAiThinking) {
      startContinuousListening()
    }
  }

  // Handle text input for HeyGen
  const handleTextInput = (text, taskType = 'talk') => {
    if (!sessionInfo) {
      showToaster({ msg: "No active session", eType: 'e' })
      return
    }

    if (!text.trim()) {
      showToaster({ msg: "Please enter some text", eType: 'w' })
      return
    }

    try {
      isAiMessageEnded.current = true
      addChatMessage(text, 'U')
      setisAiThinking(true) // Show thinking indicator when user sends message
      sendMessageFunc({
        iSessionId: sessionInfo.session_id,
        sText: text.trim()
      })
    } catch (err) {
      handleApiError(err, "Send message")
    }
  }
  // useEffect(() => {
  //   return () => {
  //     i

  //   }
  // }, [])
  const handleTalk = () => {
    const text = taskInput.trim()
    if (text) {
      handleTextInput(text, 'talk')
      setTaskInput('')
    }
  }

  const handleRepeat = () => {
    const text = taskInput.trim()
    if (text) {
      handleTextInput(text, 'repeat')
      setTaskInput('')
    }
  }

  // Close session function
  const handleCloseSession = async () => {
    try {
      setIsLoading(true)

      if (sessionInfo) {
        stopSessionFunc({
          iSessionId: sessionInfo.session_id
        })
      }
      // Close WebSocket
      if (webSocketRef.current) {
        webSocketRef.current.close()
      }
      // Disconnect from LiveKit room
      if (roomRef.current) {
        roomRef.current.disconnect()
      }
      // Clean up media
      if (mediaElementRef.current) {
        mediaElementRef.current.srcObject = null
        mediaElementRef.current.poster = WelcomeImage
      }
      // Reset state
      setSessionInfo(null)
      setIsConnected(false)
      setIsVideoLoading(true)
      setVideoError('')
      setOldChatData([])
      setIsAiSpeaking(false)
      setIsListening(false)
      setTaskInput('')
      setChatMessages([])
      roomRef.current = null
      webSocketRef.current = null
      window.location.href = '/ai-tutor'
    } catch (error) {
      console.error('Error closing session:', error)
    } finally {
      setIsLoading(false)
    }
  }
  function handleStartNewChat() {
    querySearchParams.delete('chatId')
    window.location.href = `/ai-chat?${querySearchParams.toString()}`

    setOldChatData([])
    setSessionInfo(null)
    setIsConnected(false)
    setIsVideoLoading(true)
    setIsAiSpeaking(false)
    setIsListening(false)
    setTaskInput('')
    setChatMessages([])
    setSessionInfo(null)
    setIsConnected(false)
    setIsVideoLoading(true)
    setVideoError('')
    roomRef.current = null
    webSocketRef.current = null
    handleStartSession()
  }

  function handleStartOldChat(chatId) {
    getConversationByIdFunc({ iSessionId: chatId, order: 'asc' })
    setSessionInfo(null)
    setChatMessages([])
    setIsAiSpeaking(false)
    setIsListening(false)
    setTaskInput('')
    setOldChatData([])
    setIsConnected(false)
    setIsVideoLoading(true)
    setVideoError('')
    roomRef.current = null
    webSocketRef.current = null
  }

  return (
    <>
      <AiHeader sessionInfo={sessionInfo} oldChatData={oldChatData} handleStartNewChat={handleStartNewChat} languageName={languageName} handleCloseSession={handleCloseSession} />
      <div className='flex gap-[23px] h-[calc(100vh-101px)] mxs:h-[calc(100vh-61px)] min-h-[calc(500px-101px)] mxsm:h-[calc(100vh-59px)] mxsm:min-h-fit overflow-hidden'>
        <div className=' mxsm:hidden'>
          <ChatHistory handleStartNewChat={handleStartNewChat} handleStartOldChat={() => {}} />
        </div>
        <div className='flex items-center flex-row flex-grow mxsm:flex-col mxsm:items-start max-w-[1184px] mt-3.5 mxsm:mt-0 pr-4 mxsm:pr-0'>
          <div className='flex-shrink-0 min-w-[424px] max-w-[424px] xl:min-w-[350px] xl:max-w-[300px] lg:min-w-[300px] lg:max-w-[350px] md:min-w-[280px] md:max-w-[280px] mxsm:min-w-fit mxsm:max-w-fit mxsm:mx-auto mxsm:p-4 p-5'>
            <div className='w-fit mx-auto border-[1.5px] border-sky rounded-full p-4 mxsm:p-2 bg-neutral-200 relative'>
              <video
                ref={mediaElementRef}
                autoPlay={true}
                playsInline
                poster={!isConnected || !mediaElementRef?.current?.srcObject ? WelcomeImage : undefined}
                muted={isMuted}
                controls={false}
                alt='Welcome AI Tutor'
                className='mx-auto w-[226px] h-[226px] md:w-[200px] md:h-[200px] mxsm:w-[104px] mxsm:h-[104px] rounded-full object-cover'
                width={226}
                height={226}
              />
              {/* Loading/Error Overlay - Only show when there's an error or specific loading state */}
              {(videoError || (isVideoLoading && !isConnected)) && (
                <div className={`absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-full transition-opacity duration-500`}>
                  <div className="text-center">
                    <MyImage src={WelcomeImage} alt="Avatar" width={226} height={226} className='w-[226px] h-[226px] md:w-[200px] md:h-[200px] mxsm:w-[104px] mxsm:h-[104px] rounded-full object-cover' />
                  </div>
                </div>
              )}
              {((isAiThinking || isListening) && !chatId) ? (
                <p className={`px-5 py-2 mxsm:px-3 mxsm:py-1.5 text-base mxsm:text-xs border border-neutral-200 rounded-full w-fit absolute left-2/4 -translate-x-2/4 -bottom-1 ${isAiSpeaking ? 'text-primary bg-neutral-80' : isAiThinking ? 'text-yellow bg-neutral-80' : isConnected ? 'text-green bg-neutral-80' : 'text-gray-500 bg-gray-200'}`}>
                  {isAiSpeaking ? 'Speaking...' : isAiThinking ? 'Thinking...' : isListening ? 'Listening...' : ''}

                </p>
              ) : ''
              }
            </div>

            <div className='flex items-center justify-center gap-3 mt-5'>
              <button
                onClick={handleVolumeToggle}
                className={`p-2 w-10 h-10 mxsm:w-8 mxsm:h-8 border text-primary border-neutral-200 rounded-full hover:bg-neutral-100 transition-colors ${isMuted ? 'bg-red-100 text-red-500' : 'bg-neutral-80'
                  }`}
                title={isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                {isMuted ? <IconVolumeMute /> : <IconVolume />}
              </button>
              <div className='flex items-center px-4 py-2 rounded-full bg-neutral-80 border gap-2 border-neutral-200 text-base mxsm:text-xs text-neutral-900'>
                <span className='w-6 h-6 block'><IconTranslate /></span>
                {languageName}
              </div>
            </div>
          </div>
          <ChatSection isGettingConversationById={isGettingConversationById} oldChatData={oldChatData} isAiSpeaking={isAiSpeaking} isAiThinking={isAiThinking} setisAiThinking={setisAiThinking} chatMessages={chatMessages} setChatMessages={setChatMessages} sessionInfo={sessionInfo} toggleListening={toggleListening} handleVolumeToggle={handleVolumeToggle} isConnected={isConnected} isLoading={isLoading} setTaskInput={setTaskInput} handleTalk={handleTalk} handleRepeat={handleRepeat} taskInput={taskInput} />
        </div>
      </div>

    </>
  )
}
