'use client'
import Breadcrumb from '@/shared/ui/breadcrumb'
import React, { useEffect, useRef, useState, useCallback } from 'react'
import UpNext from '../courseDetail/upNext'
import RelatedCourses from '../courseDetail/relatedCourses'
import Profile from '@/assets/images/no-profile.svg'
import MyImage from '@/shared/ui/myImage'
import Button from '@/shared/ui/button'
import propTypes from 'prop-types'
import { getImageUrl } from '@/shared/utils'
import VideoComments from './comments'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'
import { getCommentList } from '@/api/videoComment'
import { useBreadcrumbPaths } from '@/shared/hooks/useBreadcrumbPaths'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { trackVideoWatch } from '@/api/user'
import { formatDuration, getDeviceOS, getBrowser, getDeviceType, timeToSeconds, addDurations } from '@/shared/constant'
import { useMutation, useQuery } from '@tanstack/react-query'
import { getVideoDetailById } from '@/api/courses'

function VideoDetail({ videoId }) {
  const sessionWatchDurationRef = useRef(0)
  const lastPlayTimestampRef = useRef(null)

  const pathname = usePathname()
  const containerRef = useRef(null)
  const [menuItems, setMenuItems] = useState([])
  const iframeRef = useRef(null)
  const playerRef = useRef(null)
  const [isPlayerReady, setIsPlayerReady] = useState(false)
  const videoPositionRef = useRef(0)
  const videoDurationRef = useRef(0)
  const isVideoPlayingRef = useRef(true)
  const { data: videoDetailsData } = useQuery({
    queryKey: ['videoDetailsData', videoId],
    queryFn: () => getVideoDetailById(videoId),
    staleTime: 0
  })

  useEffect(() => {
    if (pathname) {
      const { pathObject } = useBreadcrumbPaths(pathname)
      const removeLastItem = pathObject.slice(0, -2)?.map((item) => item.href ? item : { label: 'Explore', href: '/explore' })
      setMenuItems(removeLastItem || [])
    }
  }, [pathname])

  const { data: commentList, onScrollBottom: handleCommentListScrollBottom, isFetchingNextPage, refetch: refetchCommentList } = useGenericInfiniteQuery({
    queryKey: ['CommentList', videoDetailsData?._id],
    queryFn: ({ start, limit }) =>
      getCommentList({
        videoId: videoDetailsData?._id,
        start,
        limit
      }),
    enabled: !!videoDetailsData?._id,
    getList: (data) => data?.results || [],
    getTotal: (data) => data?.total || 0
  })

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 10) {
        handleCommentListScrollBottom()
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleCommentListScrollBottom])

  const { mutate: trackVideoWatchMutation } = useMutation({
    mutationKey: ['trackVideoWatchMutation'],
    mutationFn: trackVideoWatch
  })

  const handleTrackVideoWatch = useCallback(async () => {
    const watchData = {
      iVideoId: videoDetailsData._id,
      nWatchDuration: addDurations(formatDuration(sessionWatchDurationRef.current), videoDetailsData?.nWatchedDuration),
      nLastPosition: formatDuration(videoPositionRef.current),
      sDeviceType: getDeviceType(),
      sDeviceOS: getDeviceOS(),
      sBrowser: getBrowser()
    }

    if (videoPositionRef.current && videoPositionRef.current > 0) {
      trackVideoWatchMutation(watchData)
    }
  }, [videoDetailsData?._id, trackVideoWatchMutation])

  // Initialize Bunny.net Player JS and set up event listeners
  useEffect(() => {
    if (!isPlayerReady || !iframeRef.current || typeof window === 'undefined' || !window.playerjs) {
      return
    }

    try {
      // Initialize the Player.js instance
      const player = new window.playerjs.Player(iframeRef.current)
      playerRef.current = player

      // Event: ready - Player is ready
      player.on('ready', () => {
        // You can add your tracking logic here
      })

      // Event: play - Video starts playing
      player.on('play', (data) => {
        isVideoPlayingRef.current = true
        lastPlayTimestampRef.current = new Date()
      })

      // Event: pause - Video is paused
      player.on('pause', async () => {
        isVideoPlayingRef.current = false
        // Calculate how long this play session lasted
        if (lastPlayTimestampRef.current) {
          const watchedFor = (Date.now() - lastPlayTimestampRef.current) / 1000 // in seconds
          sessionWatchDurationRef.current += watchedFor
          lastPlayTimestampRef.current = null
        }
        await handleTrackVideoWatch()
      })
      player.on('seeked', async (data) => {
        // console.log(seekedDuration, "Seeked Duration")
      })

      // Event: timeupdate - Provides current time and duration during playback
      player.on('timeupdate', (data) => {
        try {
          const timingData = typeof data === 'string' ? JSON.parse(data) : data
          // Store current position and duration for API call
          videoPositionRef.current = timingData.seconds || 0
          videoDurationRef.current = timingData.duration || 0
        } catch (error) {
          console.error('Error parsing timeupdate data:', error)
        }
      })

      // Event: ended - Video has finished playing
      player.on('ended', async () => {
        if (isVideoPlayingRef.current) {
          if (lastPlayTimestampRef.current) {
            const watchedFor = (Date.now() - lastPlayTimestampRef.current) / 1000
            sessionWatchDurationRef.current += watchedFor
            lastPlayTimestampRef.current = null
          }

          await handleTrackVideoWatch()
        }
        // Example: trackVideoEvent('ended', videoDetailsData?._id)
      })

      // Event: seeked - Video has been seeked by the user

      // Event: error - An error occurred during playback
      player.on('error', (error) => {
        console.error('Video playback error:', error)
      })

      // Cleanup function
      return () => {
        if (playerRef.current) {
          try {
            // Remove all event listeners if the player has an off method
            if (typeof playerRef.current.off === 'function') {
              playerRef.current.off('ready')
              playerRef.current.off('play')
              playerRef.current.off('pause')
              playerRef.current.off('timeupdate')
              playerRef.current.off('ended')
              playerRef.current.off('seeked')
              playerRef.current.off('error')
            }
          } catch (error) {
            console.error('Error cleaning up player:', error)
          }
          playerRef.current = null
        }
      }
    } catch (error) {
      console.error('Error initializing Bunny.net Player:', error)
    }
  }, [isPlayerReady, videoDetailsData?._id])

  // Handle Player.js script load
  const handlePlayerScriptLoad = () => {
    // Check if Player.js is loaded and iframe exists
    if (window.playerjs && iframeRef.current) {
      setIsPlayerReady(true)
    } else if (window.playerjs) {
      // If script loaded but iframe not ready, wait a bit and try again
      setTimeout(() => {
        if (iframeRef.current) {
          setIsPlayerReady(true)
        }
      }, 100)
    }
  }

  // Also check when iframe is mounted
  useEffect(() => {
    if (iframeRef.current && window.playerjs && !isPlayerReady) {
      setIsPlayerReady(true)
    }
  }, [videoDetailsData?.sWebUrl, isPlayerReady])

  // Track video watch on component unmount (route change within app)
  useEffect(() => {
    return () => {
      // Component is unmounting, track the video watch
      handleTrackVideoWatch()
    }
  }, [handleTrackVideoWatch])

  // Track video watch on browser navigation (back/forward/close)
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (lastPlayTimestampRef.current) {
        const watchedFor = (Date.now() - lastPlayTimestampRef.current) / 1000
        sessionWatchDurationRef.current += watchedFor
        lastPlayTimestampRef.current = null
      }

      handleTrackVideoWatch()
    }
    const handleVisibilityChange = () => {
      // Track when tab becomes hidden (user switching tabs or closing)
      if (document.hidden && lastPlayTimestampRef.current) {
        const watchedFor = (Date.now() - lastPlayTimestampRef.current) / 1000
        sessionWatchDurationRef.current += watchedFor
        lastPlayTimestampRef.current = null
        handleTrackVideoWatch()
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [handleTrackVideoWatch, videoDetailsData?._id])

  return (
        <div className='pt-6 pb-20 mxs:pb-5'>
            <div className='container' ref={containerRef}>
                <Breadcrumb items={menuItems} />

                {/* Load Bunny.net Player.js library */}
                <Script
                  src="https://assets.mediadelivery.net/playerjs/player-0.1.0.min.js"
                  strategy="lazyOnload"
                  onLoad={handlePlayerScriptLoad}
                  onError={(e) => {
                    console.error('Failed to load Bunny.net Player.js:', e)
                  }}
                />

                <div style={{ position: "relative", paddingTop: "20px" }}>
                    <iframe
                        ref={iframeRef}
                        id="bunny-stream-embed"
                        src={videoDetailsData?.sWebUrl ? `${videoDetailsData?.sWebUrl}&autoplay=true&t=${videoDetailsData?.nLastPosition !== videoDetailsData?.iDuration ? timeToSeconds(videoDetailsData?.nLastPosition) : 0}` : videoDetailsData?.sWebUrl}
                        className='w-full h-[500px] rounded-xl'
                        allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                        allowFullScreen
                        autoPlay={false}
                        title={videoDetailsData?.sTitle || ''}
                    />

                </div>
                <div className='grid grid-cols-12 gap-6 mt-6 '>
                    <div className='col-span-8 mxsm:col-span-12  ' >
                        <h2 className='text-[28px]/[36px] mxs:text-xl text-neutral-950 font-semibold'>{videoDetailsData?.sTitle || ''}</h2>
                        <div className='flex items-center gap-4 mt-3'>
                            <span className='text-green bg-green/20 py-1.5 px-3 rounded-xl text-sm mxs:text-xs'>{videoDetailsData?.ePlanType === "freemium" ? 'Free' : 'Paid'}</span>
                            <p className='text-base text-neutral-600'>{videoDetailsData?.iDuration || '00:00:00'} </p>
                        </div>
                        <div className='flex items-center gap-2 mt-5 mxs:mt-4'>
                            <MyImage width={40} height={40} src={videoDetailsData?.oSubject?.sImage ? getImageUrl(videoDetailsData?.oSubject?.sImage) : Profile} className='w-10 h-10 mxs:w-8 mxs:h-8 flex-shrink-0 object-cover rounded-full border border-primary' alt='Profile' />
                            <div>
                                <p className='text-base mxs:text-sm font-semibold text-white'>{videoDetailsData?.oSubject?.sTeacher || ''}</p>
                                <p className='text-sm mxs:text-xs font-medium text-primary-700'>{videoDetailsData?.oSubject?.sName || ''}</p>
                            </div>
                        </div>
                        <p className='text-base mxs:text-sm text-neutral-700 mt-5 mxs:mt-4'>{ videoDetailsData?.sDescription || ''}</p>
                        <div className='flex items-center p-6 gap-6 bg-neutral-80 border border-neutral-200 rounded-xl mt-6'>
                            <div>
                                <h6 className='text-xl text-neutral-950'>Test Your Knowledge</h6>
                                <p className='text-base text-neutral-800 mt-[18px] mxs:mt-3'>Complete this quiz to test your understanding of financial statements and accounting principles.</p>
                                <Button size='sm' className='mt-[18px] !text-sm'>Start Quiz</Button>
                            </div>
                            <Button className='!px-3 !py-1.5 !text-sm flex-shrink-0'>5 Questions</Button>
                        </div>
                        <VideoComments isFetchingNextPage={isFetchingNextPage} commentList={commentList} videoId={videoDetailsData?._id} refetchCommentList={refetchCommentList} />
                    </div>
                    <div className='col-span-4 mxsm:col-span-12'>
                        <div className='sticky top-[90px] space-y-5'>
                          { videoDetailsData?.aUpNextVideos?.length > 0 && <UpNext data={videoDetailsData?.aUpNextVideos} />}
                          { videoDetailsData?.aRelatedCourses?.length > 0 && <RelatedCourses data={videoDetailsData?.aRelatedCourses} />}
                        </div>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default VideoDetail

VideoDetail.propTypes = {
  videoId: propTypes.string.isRequired
}
