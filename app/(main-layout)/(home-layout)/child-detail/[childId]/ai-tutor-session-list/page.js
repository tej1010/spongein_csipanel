import React from 'react'
import AITutorSessionList from '@/shared/components/parent/childDetail/aiTutorSessionList'
import PropTypes from 'prop-types'

function Page({ params }) {
  return (
    <AITutorSessionList childId={params.childId} eRole={params.eRole} />
  )
}

Page.propTypes = {
  params: PropTypes.shape({
    childId: PropTypes.string,
    eRole: PropTypes.string
  }).isRequired
}

export default Page
