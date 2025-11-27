import PropTypes from 'prop-types'
import { PLANS } from '@/shared/constant'
import IconSucess from '@/shared/icon/sucess'

function PlanCard({ type, isSelected, onSelect }) {
  const plan = PLANS[type]

  return (
      <div className={type === 'freemium' ? 'pt-[52px] mxs:pt-0' : ''}>
        {plan.badge && (
          <span className='inline-block text-sm py-2 px-4 rounded-t-lg bg-primary text-white font-semibold'>
            {plan.badge}
          </span>
        )}
        <div
          className={`p-5 mxs:p-3.5 border rounded-xl cursor-pointer h-full 
            ${isSelected ? 'border-primary bg-primary/10' : 'border-neutral-400 bg-neutral-100'} 
            ${type === 'premium' ? 'rounded-tl-none' : ''}`}
          onClick={onSelect}
        >
          <p className='text-xl mxs:text-base font-bold text-[#F1F5F9]'>{plan.title}</p>
          <h6 className='text-3xl text-primary-800 font-bold mt-2 flex items-center gap-2'>
            {plan.price}
            <span className='text-base text-neutral-700'>{plan.subtitle}</span>
          </h6>
          <div className='mt-5'>
            {plan.features.map((text, idx) => (
              <div key={idx} className='flex items-center gap-3 mb-3 last:mb-0'>
                <span className='w-5 h-5 block flex-shrink-0 text-[#00FFAA]'>
                  <IconSucess />
                </span>
                <p className='text-sm text-neutral-800'>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
  )
}

export default PlanCard

PlanCard.propTypes = {
  type: PropTypes.string.isRequired,
  isSelected: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired
}
