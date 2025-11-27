import { getListLanguage } from "@/api/aiToturial"
import IndexPageAiTutor from "@/shared/components/aiTutorPage"

async function Page() {
  const languages = await getListLanguage()

  return (
    <>
        <IndexPageAiTutor languages={languages?.data?.data} />
    </>
  )
}

export default Page
