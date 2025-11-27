import React, { useState } from 'react'

import MyImage from '@/shared/ui/myImage'
import Profile from '@/assets/images/no-profile.svg'
import Button from '@/shared/ui/button'
import propTypes from 'prop-types'
import VideoCommentCard from './commentCard'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addCommentVideo, addLikeComment } from '@/api/videoComment'
import { ButtonLoader, TableLoader } from '@/shared/ui/loaders'
import { useUserData } from '@/shared/hooks/useUserData'
import { getImageUrl } from '@/shared/utils'

export default function VideoComments({ videoId, commentList, refetchCommentList, isFetchingNextPage }) {
  const [commentText, setCommentText] = useState('')
  const { userData } = useUserData()
  const queryClient = useQueryClient()
  const { mutate: addComment, isPending: isAddingComment } = useMutation({
    mutationFn: (data) => addCommentVideo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['CommentList'] })
      setCommentText('')
      refetchCommentList()
    }
  })

  const { mutate: likeComment, isPending: isLikingComment } = useMutation({
    mutationFn: (commentId) => addLikeComment(commentId),
    onSuccess: async () => {
      refetchCommentList()
    }
  })

  const handleAddComment = () => {
    addComment({ iVideoId: videoId, sComment: commentText })
  }
  const handleLikeComment = (commentId) => {
    likeComment(commentId)
  }

  return (
    <>
      <p className='text-base font-bold text-neutral-900 mt-6'>Comments</p>
      <div className='flex items-center justify-between py-[18px] px-4 mxs:py-4 bg-neutral-80 border border-neutral-200 rounded-xl mt-4'>
        <div className='flex items-center gap-4 flex-grow'>
          <MyImage width={40} height={40} src={userData?.user?.sImage ? getImageUrl(userData?.user?.sImage) : Profile} className='w-10 h-10 flex-shrink-0 object-cover rounded-full' alt='Profile' />
          <input type='text' placeholder='Add a comment...' className='w-full bg-transparent outline-none text-base text-neutral-500 flex-grow' value={commentText}
           onChange={(e) => setCommentText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !isAddingComment && commentText.trim() && handleAddComment()} />
        </div>
        <div className='flex items-center gap-4 flex-shrink-0'>
          {/* <button className='w-5 h-5 block'><IconMic /></button> */}
          <Button size='sm' className=' !text-sm' disabled={isAddingComment || !commentText.trim()} onClick={handleAddComment}>{isAddingComment ? <ButtonLoader size='xs'/> : 'Post'}</Button>
        </div>
      </div>
      <div className='mt-3 space-y-3'>
        {commentList?.length > 0 && commentList?.map((comment) => (
          <VideoCommentCard isLikingComment={isLikingComment} key={comment?._id} comment={comment} handleLikeComment={handleLikeComment} />
        ))}
        {isFetchingNextPage && <TableLoader color='red' size='xs' text='Loading more comments...' />}
        {/* <div className='flex items-start gap-2.5 rounded-xl p-4 bg-neutral-80'>
          <MyImage width={40} height={40} src={Profile} className='w-10 h-10 flex-shrink-0 object-cover rounded-full' alt='Profile' />
          <div>
            <h6 className='text-base mxs:text-sm text-neutral-800'>Kwame Asante <span className='text-sm mxs:text-xs text-neutral inline-block ml-1'>2 hours ago</span></h6>
            <p className='text-base mxs:text-xs text-neutral-900 mt-2'>This lesson really helped me understand the relationship between different financial statements. Thank you!</p>
            <div className='flex items-center gap-4 mt-2'>
              <button className='flex items-center gap-2 text-neutral text-sm'><span className=' w-3.5 h-3.5'><IconThumb /></span> 12</button>
              <button className='flex items-center gap-2 text-neutral text-sm'>Reply</button>
            </div>
          </div>
        </div> */}
      </div>
    </>
  )
}

VideoComments.propTypes = {
  commentList: propTypes.array.isRequired,
  videoId: propTypes.string.isRequired,
  refetchCommentList: propTypes.func.isRequired,
  isFetchingNextPage: propTypes.bool.isRequired
}
