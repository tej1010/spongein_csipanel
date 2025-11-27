'use client'
import React from 'react'
import SubscriptionsCard from './subscriptionsCard'
import IconDownload from '@/shared/icon/download'

function Subscriptions() {
  const billingHistory = [
    {
      id: 1,
      date: 'Jan 15, 2024',
      child: 'Emma Johnson',
      plan: 'Premium Annual',
      amount: '$199.99',
      status: 'Paid',
      invoiceUrl: '#'
    },
    {
      id: 2,
      date: 'Nov 10, 2024',
      child: 'Sophia Johnson',
      plan: 'Premium Monthly',
      amount: '$19.99',
      status: 'Paid',
      invoiceUrl: '#'
    }
  ]
  return (
        <div className='py-11 mxs:py-8'>
            <div className='container'>
                <h1 className='text-[28px]/[36px] mxs:text-xl font-bold text-[#F3F4F6]'>Subscriptions Page</h1>
                <p className='text-base mxs:text-xs text-neutral-900 mt-1.5'>Manage your children&apos;s learning plans and billing information in one place.</p>
                <div className='grid grid-cols-3 lg:grid-cols-2 md:grid-cols-2 gap-6 mxs:gap-4 mt-6 mxs:mt-4 sm:grid-cols-2 mxs:grid-cols-1'>
                    <SubscriptionsCard status="active" renewalDate="Jan 15, 2025" />
                    <SubscriptionsCard status="trial" trialDaysLeft={5} />
                    <SubscriptionsCard status="expired" expiryDate="1 January 2024" />
                </div>
                <div className='bg-neutral-50 rounded-xl p-6 mxs:p-4 mt-6 mxs:mt-4'>
                    <h5 className='text-xl mxs:text-lg font-semibold text-neutral-950'>Billing History</h5>
                    <div className='mt-6 overflow-x-auto'>
                        <table className='w-full mxsm:whitespace-nowrap'>
                            <thead>
                                <tr className='border-b border-neutral-200'>
                                    <th className='text-left text-sm font-medium text-neutral-700 pb-3'>Date</th>
                                    <th className='text-left text-sm font-medium text-neutral-700 pb-3'>Child</th>
                                    <th className='text-left text-sm font-medium text-neutral-700 pb-3'>Plan</th>
                                    <th className='text-left text-sm font-medium text-neutral-700 pb-3'>Amount</th>
                                    <th className='text-left text-sm font-medium text-neutral-700 pb-3'>Status</th>
                                    <th className='text-left text-sm font-medium text-neutral-700 pb-3'>Invoice</th>
                                </tr>
                            </thead>
                            <tbody>
                                {billingHistory.map((record) => (
                                    <tr key={record.id} className='border-b border-neutral-200'>
                                        <td className='py-4 pr-3 text-base mxs:text-sm text-neutral-950'>{record.date}</td>
                                        <td className='py-4 pr-3 text-base mxs:text-sm text-neutral-950'>{record.child}</td>
                                        <td className='py-4 pr-3 text-base mxs:text-sm text-neutral-950'>{record.plan}</td>
                                        <td className='py-4 pr-3 text-base mxs:text-sm text-neutral-950'>{record.amount} </td>
                                        <td className='py-4'>
                                            <span className='py-1 px-3 text-sm text-white font-medium  bg-sky rounded-[20px]'>
                                                {record.status}
                                            </span>
                                        </td>
                                        <td className='py-4 pr-3'>
                                            <a
                                                href={record.invoiceUrl}
                                                className='flex items-center gap-2 text-sky text-base hover:underline'
                                            >
                                                <span className='w-4 h-4'>
                                                    <IconDownload />
                                                </span>
                                                Download
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Subscriptions
