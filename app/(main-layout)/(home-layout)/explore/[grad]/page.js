import GradePage from '@/shared/pages/gradePage'
import propTypes from 'prop-types'

export default async function Page({ params }) {
  return <GradePage params={params} options={{ paramKey: 'iGradeId' }} />
}

Page.propTypes = {
  params: propTypes.object
}
