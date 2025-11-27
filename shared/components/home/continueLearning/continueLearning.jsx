import MyImage from "@/shared/ui/myImage"
import CourseImage1 from '@/assets/images/python.png'
import IconOutlineClock from "@/shared/icon/outlineClock"
import Button from "@/shared/ui/button"
import IconPlay from "@/shared/icon/play"
import propTypes from "prop-types"
import { useRouter } from "next/navigation"
import { getImageUrl } from "@/shared/utils"
import { percentageWatched } from "@/shared/constant"
export default function ContinueLearningCard({ colors, data, className }) {
  const router = useRouter()
  function handleResume() {
    router.push(data?.iVideoId?.seo?.slug)
  }
  return (
    <div className={`rounded-xl border border-neutral-200 ${className}`}>
        <div className="relative h-[231px] xxs:h-[160px] p-3 before:absolute before:w-full before:h-full before:bg-cardOverlay before:rounded-t-xl before:top-0 before:left-0 overflow-hidden">
            <span className={`py-1 px-3 rounded-full bg-${colors?.color} ${colors?.textColor} z-10 inline-block text-xs/[18px] font-medium relative`}>{data?.iSubjectId?.sName}</span>
            <MyImage src={data?.iVideoId?.sThumbnailUrl ? getImageUrl(data?.iVideoId?.sThumbnailUrl) : CourseImage1} className="absolute top-0 left-0 w-full h-full object-cover object-center rounded-t-xl -z-10" width={424} height={231} alt={data?.iVideoId?.sTitle || ''} />
            <div className="absolute bottom-0 left-0 w-full h-1 bg-neutral-100">
                <div className={` absolute bottom-0 left-0 h-full bg-${colors?.color}`} style={{ width: `${parseFloat(percentageWatched(data?.nLastPosition, data?.nTotalDuration)).toFixed(2)}%` }}></div>
            </div>
        </div>
        <div className="p-4">
            <h3 className="text-base mxs:text-sm font-bold text-[#F3F4F6] line-clamp-1">{data?.iVideoId?.sTitle}</h3>
            <div className="flex items-center gap-3 justify-between mt-3">
                <p className="text-sm mxs:text-xs text-neutral-700 flex items-center gap-1"><span className="w-4 h-4 block"><IconOutlineClock /></span>{data?.iTermId?.sName} </p>
                <p className={`text-${colors?.color} text-sm mxs:text-xs font-medium`}>{parseFloat(percentageWatched(data?.nLastPosition, data?.nTotalDuration)).toFixed(2)}% complete</p>
            </div>
            <Button variant="gray" className="w-full mt-4 !text-sm mxs:!text-xs !py-2.5" onClick={handleResume}><span className="w-5 h-5 block text-neutral-800" > <IconPlay/></span>Resume</Button>
        </div>
    </div>
  )
}
ContinueLearningCard.propTypes = {
  data: propTypes.object.isRequired,
  colors: propTypes.string.isRequired,
  className: propTypes.string
}
