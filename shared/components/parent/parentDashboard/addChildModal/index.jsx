import React, { useState } from 'react'
import PropTypes from 'prop-types'
import AddedSuccessfully from './addedSuccessfully'
import CompletePayment from './completePayment'
import AddChild from './addChild'
import SelectPlan from './selectPlan'
import { useAuth } from '@/shared/context/auth-context'
import { useUserData } from '@/shared/hooks/useUserData'

function AddChildModal({ onClose, data }) {
  const [currentStep, setCurrentStep] = useState('addChild')
  const [childData, setChildData] = useState(null)
  const authContext = useAuth()
  const { userData } = useUserData()
  const userRole = authContext?.userRole || userData?.user?.eRole || null

  const handleStepChange = (step, data = null) => {
    setCurrentStep(step)
    if (data) {
      setChildData(data)
    }
  }

  const handleClose = (success = false) => {
    onClose(success)
  }

  const handleBack = () => {
    if (currentStep === 'selectPlan') {
      setCurrentStep('addChild')
    } else if (currentStep === 'completePayment') {
      setCurrentStep('selectPlan')
    }
  }

  const handleAddChildNext = (data) => {
    handleStepChange('selectPlan', data)
  }

  return (
        <>
           {currentStep === 'addChild' && (
             <AddChild
               onClose={handleClose}
               gradesData={data?.gradesData}
               initialData={childData}
               userRole={userRole}
               onNext={handleAddChildNext}
             />
           )}
           {currentStep === 'selectPlan' && (
             <SelectPlan
               onClose={handleClose}
               childData={childData}
               userRole={userRole}
               onBack={handleBack}
               onNext={(plan) => {
                 if (plan === 'premium') {
                   handleStepChange('completePayment', { ...childData, plan })
                 } else {
                   handleStepChange('addedSuccessfully', { ...childData, plan })
                 }
               }}
             />
           )}
           {currentStep === 'completePayment' && (
             <CompletePayment
               onClose={handleClose}
               childData={childData}
               onBack={handleBack}
               onNext={() => handleStepChange('addedSuccessfully')}
             />
           )}
           {currentStep === 'addedSuccessfully' && (
             <AddedSuccessfully
               onClose={handleClose}
               childData={childData}
               userRole={userRole}
             />
           )}
        </>
  )
}

AddChildModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  data: PropTypes.object
}

export default AddChildModal
