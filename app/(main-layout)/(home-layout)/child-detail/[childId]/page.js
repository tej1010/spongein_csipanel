import ChildDetail from '@/shared/components/parent/childDetail'
import React from 'react'
import PropTypes from 'prop-types'

function Page({ params, searchParams }) {
  const role = searchParams?.eRole || 'parent'
  return (
    <ChildDetail childId={params.childId} eRole={role} />
  )
}

Page.propTypes = {
  params: PropTypes.shape({
    childId: PropTypes.string
  }).isRequired,
  searchParams: PropTypes.object
}

export default Page
