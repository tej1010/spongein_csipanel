import IconImportant from '@/shared/icon/important'
import Button from '@/shared/ui/button'
import React from 'react'
import PropTypes from 'prop-types'

function EndSessionModal({ onClose, onSucceed }) {
  return (
        <div className='text-center'>
            <span className='w-16 h-16 p-5 bg-primary block text-white rounded-full mx-auto'><IconImportant /></span>
            <h6 className='text-2xl mxs:text-xl font-bold text-neutral-950 mt-8 mxs:mt-1'>End Chat Session?</h6>
            <p className='text-sm text-neutral-950 mt-8 mxsm:mt-3'>Are you sure you want to end this session? Once ended, you won&lsquo;t be able to continue this chat.</p>
            <div className='grid grid-cols-2 gap-4 mt-8'>
                <Button onClick={() => onClose(false)} variant='Darkgray' className='!w-full'>Cancel</Button>
                <Button className='w-full'
                // href='/ai-tutor'
                onClick={onSucceed}>End Chat</Button>
            </div>
        </div>
  )
}

EndSessionModal.propTypes = {
  onClose: PropTypes.func,
  onSucceed: PropTypes.func

}

export default EndSessionModal
