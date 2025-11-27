import React from 'react'
import PropTypes from 'prop-types'
import AiTutorSessionDetail from '@/shared/components/parent/childDetail/aiTutorSessionDetail'

function Page({ params }) {
  return (
    <AiTutorSessionDetail childId={params.childId} iExternalSessionId={params.sessionId} eRole={params.eRole} />
  )
}

Page.propTypes = {
  params: PropTypes.shape({
    childId: PropTypes.string,
    sessionId: PropTypes.string,
    eRole: PropTypes.string
  }).isRequired
}

export default Page
