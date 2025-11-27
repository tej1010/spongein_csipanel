import React from 'react'
import PropTypes from 'prop-types'
import IconDelete from '@/shared/icon/delete'
import IconUserAdd from '@/shared/icon/userAdd'
import Button from '@/shared/ui/button'

function StatusChangeModal({ onClose, onSucceed, data }) {
  const { studentName, isActivating } = data || {}
  const action = isActivating ? 'Activate' : 'Deactivate'
  const message = isActivating ? `Are you sure you want to Activate ${studentName}? This will restore their access and data.` : `Are you sure you want to Deactivate ${studentName}? This action cannot be undone and will remove all their progress and data.`
  const Icon = isActivating ? IconUserAdd : IconDelete
  const iconBgClass = isActivating ? 'bg-sky' : 'bg-primary'

  return (
    <div className='text-center'>
      <span className={`w-16 h-16 p-5 ${iconBgClass} block text-white rounded-full mx-auto`}>
        <Icon />
      </span>
      <h6 className='text-2xl mxs:text-xl font-bold text-white mt-8 mxs:mt-1'>
        {action} Student
      </h6>
      <p className='text-sm text-white mt-8 mxsm:mt-3'>{message}</p>
      <div className='grid grid-cols-2 gap-4 mt-8'>
        <Button onClick={() => onClose(false)} variant='Darkgray' className='!w-full'>
          Cancel
        </Button>
        <Button
          className='w-full'
          variant='primary'
          onClick={onSucceed}
        >
          {action} Student
        </Button>
      </div>
    </div>
  )
}

StatusChangeModal.propTypes = {
  onClose: PropTypes.func,
  onSucceed: PropTypes.func,
  data: PropTypes.shape({
    studentName: PropTypes.string.isRequired,
    isActivating: PropTypes.bool
  })
}

export default StatusChangeModal
