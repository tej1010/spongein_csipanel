import React from 'react'
import PropTypes from 'prop-types'

function AllSchema({ data, router }) {
  // Initialize an array to hold individual schemas
  const schemas = []

  // Render each schema individually instead of using @graph
  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}

AllSchema.propTypes = {
  data: PropTypes.object,
  router: PropTypes.string
}

export default AllSchema
