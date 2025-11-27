import React from 'react'
import PropTypes from 'prop-types'
import MyImage from '@/shared/ui/myImage'
import English from '@/assets/images/english.jpg'
import Link from 'next/link'
import { getImageUrl } from '@/shared/utils'

function LearningCard({ data }) {
  return (
        <Link href={data?.seo?.slug || '#'} className={`relative rounded-xl mxs:min-w-[191px]  mxs:max-w-[191px]`}>
            <MyImage width={191} height={120} src={data?.thumbnailUrl ? getImageUrl(data?.thumbnailUrl) : English} className='w-full h-[120px] object-cover rounded-xl' alt={data?.title || ''}/>
        </Link>
  )
}
LearningCard.propTypes = {
  title: PropTypes.string.isRequired,
  iconColor: PropTypes.string.isRequired,
  bgColor: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired,
  Icon: PropTypes.elementType.isRequired
}

export default LearningCard
