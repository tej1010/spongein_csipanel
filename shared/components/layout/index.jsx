import React from 'react'
// import Head from 'next/head'
import PropTypes from 'prop-types'

const SEOLayout = ({ children, data = {}, router }) => {
  return (
    <>
      <title>{data?.sName || data?.sTitle || 'Courses'}</title>
      <meta name="description" content={data?.sDescription} />
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      {children}
      {/* <AllSchema data={data} router={router} /> */}
    </>
  )
}

SEOLayout.propTypes = {
  children: PropTypes.node,
  isPreviewMode: PropTypes.bool,
  data: PropTypes.object,
  matchDetail: PropTypes.object,
  scoreCard: PropTypes.array,
  router: PropTypes.string
}

export default SEOLayout
