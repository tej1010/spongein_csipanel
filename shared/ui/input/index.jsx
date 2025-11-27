'use client'
import React, { useState, forwardRef } from 'react'
import PropTypes from 'prop-types'
import IconEyeOpen from '@/shared/icon/eyeOpen'
import IconEyeClose from '@/shared/icon/eyeClose'

const Input = forwardRef((props, ref) => {
  const [showPassword, setShowPassword] = useState(false)
  const {
    className,
    type,
    label,
    onChange,
    placeholder = ' ',
    defaultValue,
    icon: Icon,
    disabled,
    required = false,
    error,
    parentClass = '',
    ...rest
  } = props

  const disabledClasses = 'bg-gray-100/50 cursor-not-allowed'

  return (
    <div className={`relative ${parentClass}`}>
      {label && (
        <label className='text-sm text-neutral-800 font-normal mb-2 block'>
          {label} {required && <span className='text-primary text-lg inline-block leading-none'>*</span>}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          className={`${className || ''} px-4 py-[13px] text-base w-full rounded-lg bg-neutral-100 border
          ${error ? 'border-primary focus:border-primary' : 'border-neutral-300 focus:border-neutral-800'}
           focus:outline-none text-neutral-950 placeholder:text-neutral-600 ${disabled ? disabledClasses : ''}`}
          placeholder={placeholder}
          disabled={disabled}
          defaultValue={defaultValue}
          onChange={onChange}
          required={required}
          {...rest}
        />
        {type === 'password' && (
          <button
            type="button"
            tabIndex={-1}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 focus:outline-none w-6 h-6"
            onClick={() => setShowPassword((v) => !v)}
          >
            {showPassword ? (<IconEyeClose/>) : (<IconEyeOpen/>)}
          </button>
        )}
      </div>
      {error && <p className='text-primary text-xs mt-1.5'>{typeof error === 'string' ? error : error.message}</p>}
    </div>
  )
})

Input.displayName = 'Input'

Input.propTypes = {
  className: PropTypes.string,
  type: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  onChange: PropTypes.func,
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  disabled: PropTypes.bool,
  label: PropTypes.string,
  icon: PropTypes.elementType,
  required: PropTypes.bool,
  error: PropTypes.object,
  parentClass: PropTypes.string
}

export default Input
