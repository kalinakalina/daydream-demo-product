import Stepper from '../components/Stepper'
import InputField from '../components/InputField'
import PrimaryButton from '../components/PrimaryButton'
import { useState } from 'react'

export default function Signup(){
  const [step, setStep] = useState(1)
  return (
    <div className="bg-white rounded-lg shadow-card p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-4">Create your account</h2>
      <Stepper steps={['Account','Profile','Confirm']} current={step} />
      {step === 1 && <div className="grid gap-3 mt-4">
        <InputField label="Email" placeholder="you@example.com"/>
        <InputField label="Password" type="password" placeholder="••••••••"/>
      </div>}
      {step === 2 && <div className="grid gap-3 mt-4">
        <InputField label="Full name" placeholder="Ada Lovelace"/>
        <InputField label="Company" placeholder="Acme Inc."/>
      </div>}
      {step === 3 && <div className="mt-4 text-sm text-muted">
        Review your details and click Finish.
      </div>}
      <div className="mt-6 flex justify-between">
        <PrimaryButton variant="secondary" onClick={()=> setStep(s=> Math.max(1, s-1))}>Back</PrimaryButton>
        <PrimaryButton onClick={()=> setStep(s=> Math.min(3, s+1))}>
          {step < 3 ? 'Continue' : 'Finish'}
        </PrimaryButton>
      </div>
    </div>
  )
}
