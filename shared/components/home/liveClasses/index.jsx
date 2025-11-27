import ButtonArrow from '@/shared/ui/buttonArrow'
import React from 'react'
import LiveClassesCard from './liveClassesCard'
import { useAuth } from '@/shared/context/auth-context'
import allRoutes from '@/shared/lib/allRoutes'

function Liveclasses() {
  const { isAuthenticated } = useAuth()

  return (
        <div className='pt-8 mxs:pt-6'>
            <div className='flex items-center justify-between mb-4'>
                <h2 className='text-xl mxs:text-sm font-bold text-neutral-950'>Upcoming Live Classes</h2>
                <ButtonArrow href={isAuthenticated ? '#' : allRoutes?.login} title='View all events' />
            </div>
            <LiveClassesCard />
            <LiveClassesCard />
        </div>
  )
}

export default Liveclasses
