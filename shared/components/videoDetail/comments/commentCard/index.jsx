import React from 'react'
import IconThumb from '@/shared/icon/thumb'
import MyImage from '@/shared/ui/myImage'
import Profile from '@/assets/images/no-profile.svg'
import propTypes from 'prop-types'
import { getImageUrl, getTimeAgo } from '@/shared/utils'
export default function VideoCommentCard({ comment, handleLikeComment, isLikingComment }) {
  return (
    <div className='flex items-start gap-2.5 rounded-xl p-4 bg-neutral-80'>
    <MyImage width={40} height={40} src={comment?.iUserId?.sImage ? getImageUrl(comment?.iUserId?.sImage) : Profile} className='w-10 h-10 flex-shrink-0 object-cover rounded-full' alt='Profile' />
    <div>
      <h6 className='text-base mxs:text-sm text-neutral-800'>{comment?.iUserId?.sName || ''} <span className='text-sm mxs:text-xs text-neutral inline-block ml-1'>{getTimeAgo(comment?.dCreatedAt)}</span></h6>
      <p className='text-base mxs:text-xs text-neutral-900 mt-2'>{comment?.sComment || ''}</p>
      <div className='flex items-center gap-4 mt-2'>
        <button className='flex items-center gap-2 text-neutral text-sm'><span className=' w-3.5 h-3.5' onClick={() => handleLikeComment(comment?._id)}> {comment?.isLiked ? <IconThumb
        className='text-primary' /> : <IconThumb />}</span>{ comment?.nLikeCount || 0}</button>
        {/* <button className='flex items-center gap-2 text-neutral text-sm'>Reply </button> */}
      </div>
    </div>
  </div>
  )
}

VideoCommentCard.propTypes = {
  comment: propTypes.object.isRequired,
  handleLikeComment: propTypes.func.isRequired,
  isLikingComment: propTypes.bool.isRequired
}
