'use client'
import React, { useEffect, useState } from 'react'
import WelcomeAiTutor from '@/shared/components/aiTutorPage/welcomeAiTutor'
import Button from '@/shared/ui/button'
import MyImage from '@/shared/ui/myImage'
import propTypes from 'prop-types'
// import EnglishFlag from '@/assets/images/english-flag.svg'
import FlagPlaceholder from '@/assets/images/flag-placeholder.svg'
import Header from '@/shared/components/header'

export default function IndexPageAiTutor({ languages }) {
  const [selectedLanguage, setSelectedLanguage] = useState('')

  useEffect(() => {
    if (languages) {
      setSelectedLanguage(languages[0])
    }
  }, [languages])

  // Languages data array
  const handleLanguageSelect = (languageId) => {
    setSelectedLanguage(languageId)
  }

  return (
    <>
      <Header />
      <div className='pt-32 mxs:pt-20 pb-5'>
        <div className='container grid grid-cols-2 mxsm:grid-cols-1 gap-6 mxs:gap-4'>
          <WelcomeAiTutor />
          <div className='mxsm:pt-5 mxsm:border-t mxsm:border-neutral-200'>
            <h3 className='text-2xl mxsm:text-xl mxs:text-base font-bold text-neutral-900'>Choose Your AI Tutor Language</h3>
            <p className='text-base sm:text-sm mxs:text-xs text-neutral-700 mt-3 mxs:mt-2'>Select your preferred language to start learning. This will be used for both text and voice interactions.</p>
            <div className='grid grid-cols-3 xxs:grid-cols-2 gap-3 mt-7 mxs:mt-4'>
              {languages?.map((language) => (
                <div
                  key={language?._id}
                  onClick={() => handleLanguageSelect(language)}
                  className={`p-4 rounded-lg text-center cursor-pointer transition-all bg-neutral-100 ${selectedLanguage?._id === language?._id ? ' border border-primary' : ' border border-neutral-200 hover:bg-neutral-50'}`}
                >
                  <MyImage
                    className='w-8 h-8 object-cover mx-auto'
                    src={language?.flag || FlagPlaceholder}
                    width={32}
                    height={32}
                    alt={`${language?.sName} Flag`}
                  />
                  <p className={`text-base mt-3`}>
                    {language?.sName}
                  </p>
                </div>
              ))}
            </div>
            <Button href={`/ai-chat?language=${selectedLanguage?._id}&languageName=${selectedLanguage?.sName}`} className='w-full mt-7'>Continue</Button>
          </div>
        </div>
      </div>
    </>
  )
}
IndexPageAiTutor.propTypes = {
  languages: propTypes.array.isRequired
}
