import Link from 'next/link'
import React from 'react'
import PropTypes from 'prop-types'
import IconArrowRight from '@/shared/icon/arrowRight'
import IconClose from '@/shared/icon/close'
import IconToasterSuccess from '@/shared/icon/tosterSuccess'
import Button from '@/shared/ui/button'

function BulkUploadStatus({
  status = 'success', // 'success' or 'failed'
  studentCount = 12,
  title = 'Bulk Upload Status',
  backUrl = '#',
  onSkip,
  onContinuePayment,
  onClose,
  onTryAgain,
  validationErrors = []
}) {
  return (
        <div className='py-11 mxs:py-8'>
            <div className='container'>
                <div className='flex items-center gap-4'>
                    <Link href={backUrl} className='w-9 h-9 mxs:w-8 mxs:h-8 text-neutral-950 flex-shrink-0 rotate-180'>
                        <IconArrowRight />
                    </Link>
                    <h5 className='text-2xl mxs:text-xl font-bold text-[#F3F4F6]'>{title}</h5>
                </div>

                {status === 'success' ? (
                    <div className='p-8 bg-neutral-50 border border-neutral-200 rounded-xl mt-6 mxs:mt-4 text-center'>
                        <span className='text-[#00BA00] block w-12 h-12 mx-auto'><IconToasterSuccess /></span>
                        <h6 className='mt-6 mxs:mt-4 text-xl font-bold text-neutral-950'>🎉 Bulk Upload Successful</h6>
                        <p className='text-sm text-neutral-950 mt-6 mxs:mt-4'>All {studentCount} students were added successfully. Email notifications have been sent to their registered addresses.</p>
                        <div className='mt-6 mxs:mt-4 flex items-center mxs:flex-col mxs:items-start gap-6 mxs:gap-4 justify-center'>
                            <Button
                                variant='lightGray'
                                className='px-10 mxs:w-full'
                                onClick={onSkip}
                            >
                                Skip for Now
                            </Button>
                            <Button
                                className='px-10 mxs:w-full'
                                onClick={onContinuePayment}
                            >
                                Continue to Payment
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className='p-8 bg-neutral-50 border border-neutral-200 rounded-xl mt-6 mxs:mt-4'>
                        <div className='text-center'>
                            <span className='text-white block w-12 h-12 mx-auto p-3 bg-primary rounded-full'><IconClose /></span>
                            <h6 className='mt-6 mxs:mt-4 text-xl font-bold text-neutral-950'>Upload Failed</h6>
                            <p className='text-sm text-neutral-950 mt-6 mxs:mt-4'>No students were added. Please recheck your CSV file format and try again. (No email notifications were sent.)</p>
                        </div>

                        {validationErrors && validationErrors?.length > 0 && (
                            <div className='mt-6 mxs:mt-4'>
                                <h6 className='text-base font-semibold text-neutral-950 mb-3'>Validation Errors:</h6>
                                <div className='rounded-lg border border-neutral-200 overflow-x-auto max-h-[400px] overflow-y-auto'>
                                    <table className='w-full text-sm mxs:min-w-[600px]'>
                                        <thead className='bg-neutral-100 sticky top-0'>
                                            <tr>
                                                <th className='px-4 py-2 text-left font-semibold text-neutral-950 border-b border-neutral-200 whitespace-nowrap'>Row</th>
                                                <th className='px-4 py-2 text-left font-semibold text-neutral-950 border-b border-neutral-200 whitespace-nowrap'>Name</th>
                                                <th className='px-4 py-2 text-left font-semibold text-neutral-950 border-b border-neutral-200 whitespace-nowrap'>Email</th>
                                                <th className='px-4 py-2 text-left font-semibold text-neutral-950 border-b border-neutral-200 whitespace-nowrap'>Error</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {validationErrors?.map((error, idx) => (
                                                <tr key={idx} className='border-b border-neutral-200 last:border-b-0'>
                                                    <td className='px-4 py-2 text-neutral-900 whitespace-nowrap'>{error?.index + 1}</td>
                                                    <td className='px-4 py-2 text-neutral-900 whitespace-nowrap'>{error?.sName || '-'}</td>
                                                    <td className='px-4 py-2 text-neutral-900 whitespace-nowrap'>{error?.sEmail || '-'}</td>
                                                    <td className='px-4 py-2 text-red-600'>{error?.reason || '-'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        <div className='mt-6 mxs:mt-4 flex items-center mxs:flex-col mxs:items-start gap-6 mxs:gap-4 justify-center'>
                            <Button
                                variant='lightGray'
                                className='px-10 mxs:w-full'
                                onClick={onClose}
                            >
                                Close
                            </Button>
                            <Button
                                className='px-10 mxs:w-full'
                                onClick={onTryAgain}
                            >
                                Try Again
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
  )
}

BulkUploadStatus.propTypes = {
  status: PropTypes.oneOf(['success', 'failed']),
  studentCount: PropTypes.number,
  title: PropTypes.string,
  backUrl: PropTypes.string,
  onSkip: PropTypes.func,
  onContinuePayment: PropTypes.func,
  onClose: PropTypes.func,
  onTryAgain: PropTypes.func,
  validationErrors: PropTypes.array
}

export default BulkUploadStatus
