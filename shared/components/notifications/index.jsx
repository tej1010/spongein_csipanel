import React from 'react'
import IconDelete from '@/shared/icon/delete'
import IconPlay from '@/shared/icon/play'
import IconCertificate from '@/shared/icon/certificate'
import IconBell from '@/shared/icon/bell'
import IconCourses from '@/shared/icon/courses'

function Notifications() {
  const notifications = [
    {
      id: 1,
      title: "Congratulations! 🎉",
      message: "You've unlocked the 'Quiz Champion' badge. Keep it up!",
      time: "2 hours ago",
      isRead: false,
      icon: IconCertificate
    },
    {
      id: 2,
      title: "New Course Available! 📚",
      message: "Mathematics Advanced Level course has been added to your curriculum.",
      time: "4 hours ago",
      isRead: false,
      icon: IconCourses
    },
    {
      id: 3,
      title: "Reminder 🔔",
      message: "Don't forget to complete your daily practice session today!",
      time: "6 hours ago",
      isRead: true,
      icon: IconBell
    },
    {
      id: 4,
      title: "Video Completed ✅",
      message: "You've successfully completed the Physics Chapter 1 video lesson.",
      time: "1 day ago",
      isRead: true,
      icon: IconPlay
    }
  ]

  return (
    <div className='py-7'>
      <div className='container mx-auto px-4'>
        <div className='bg-neutral-50 border border-neutral-200 rounded-xl'>
          <div className='flex items-center justify-between p-6 mxs:p-4 gap-3 border-b border-neutral-200'>
            <h2 className='text-white text-2xl mxs:text-lg font-bold'>Notifications</h2>
            <button className='w-7 h-7 flex-shrink-0 text-neutral-700'><IconDelete /></button>
          </div>
          <div className='p-6 mxs:p-4 space-y-3'>
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 mxs:p-3 flex items-center rounded-xl gap-4 relative before:absolute before:w-full before:h-full before:bg-transparent before:top-0 before:left-0 before:transition-all before:rounded-l-xl before:border-l-2 ${
                  notification.isRead ? 'bg-neutral-100 before:border-transparent' : 'bg-neutral-200 before:border-primary-600'
                }`}
              >
                <span className={`text-neutral-950 p-3 block flex-shrink-0 w-11 h-11 rounded-full ${
                  notification.isRead ? 'bg-neutral-200' : 'bg-neutral-100'
                }`}>
                  <notification.icon/>
                </span>
                <div className='flex-grow-0'>
                  <h6 className='text-neutral-950 text-base mxs:text-sm font-semibold'>{notification.title}</h6>
                  <p className='text-sm mxs:text-xs text-neutral-800 font-medium mt-1'>{notification.message}</p>
                  <span className='mt-2 text-neutral-600 text-xs mxs:text-[10px]/[16px]'>{notification.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notifications
