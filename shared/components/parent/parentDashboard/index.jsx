import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getParentChildren } from '@/api/parent'
import WelcomeSectionParent from './welcomeSectionParent'
import ProgressOverview from './progressOverview'
import ChildCard from './childCard'

function ParentDashboard() {
  const [filter, setFilter] = useState()

  const { data: childrenData } = useQuery({
    queryKey: ['parentChildren', filter || null],
    queryFn: () => getParentChildren(filter ? { isFullResponse: true, filter } : { isFullResponse: true })
  })

  return (
        <div className='py-12 mxsm:py-8'>
            <div className='container'>
                <WelcomeSectionParent childrenData={childrenData} />
                <div className='mt-6 grid grid-cols-3 sm:grid-cols-2 mxs:flex gap-6 mxs:gap-4 mxs:overflow-x-auto'>
                    {childrenData?.length > 0 ? (
                      childrenData?.map((child, index) => (
                        <ChildCard key={child._id || index} childData={child} />
                      ))
                    ) : null}
                </div>
                <ProgressOverview
                  className='mt-8 mxs:mt-5'
                  childrenData={childrenData}
                  filterValue={filter}
                  onFilterChange={setFilter}
                />
            </div>
        </div>
  )
}

export default ParentDashboard
