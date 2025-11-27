import React from 'react'
import PropTypes from 'prop-types'
import IconDelete from '@/shared/icon/delete'
import Button from '@/shared/ui/button'

function DeleteStudentModal({ onClose, onSucceed, data }) {
  const { studentName } = data || {}
  const message = `Are you sure you want to delete ${studentName}? This action cannot be undone and will permanently remove all their data, progress, and records.`

  return (
    <div className='text-center'>
      <span className='w-16 h-16 p-5 bg-primary block text-white rounded-full mx-auto'>
        <IconDelete />
      </span>
      <h6 className='text-2xl mxs:text-xl font-bold text-white mt-8 mxs:mt-1'>
        Delete Student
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
          Delete Student
        </Button>
      </div>
    </div>
  )
}

DeleteStudentModal.propTypes = {
  onClose: PropTypes.func,
  onSucceed: PropTypes.func,
  data: PropTypes.shape({
    studentName: PropTypes.string.isRequired
  })
}

export default DeleteStudentModal
