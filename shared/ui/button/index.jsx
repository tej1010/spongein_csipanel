'use client'
import React from 'react'
import PropTypes from 'prop-types'
import Link from 'next/link'
import { ButtonLoader } from '../loaders'

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-primary-600 font-semibold',
  secondary: 'bg-white text-secondary hover:bg-primary hover:text-white',
  sky: 'bg-sky text-neutral-950 hover:bg-primary font-medium',
  'outline-btn': 'border border-yellow text-yellow bg-transparent hover:bg-yellow hover:text-black hover:border-yellow font-medium',
  'red-outline-btn': 'border border-primary text-primary bg-transparent hover:bg-primary hover:text-white hover:border-primary font-medium',
  'sky-outline-btn': 'border border-sky text-sky bg-transparent hover:bg-sky hover:text-white hover:border-sky font-medium',
  'red-light-outline-btn': 'border border-primary-600 text-primary-600 bg-transparent hover:bg-primary-600 hover:text-white hover:border-primary-600 font-medium',
  redGradient: 'bg-highlightGradient hover:!bg-primary text-white font-semibold ',
  gray: 'bg-neutral-300 hover:!bg-primary text-white font-semibold ',
  Darkgray: 'bg-neutral-200 hover:!bg-primary text-neutral-900 font-semibold ',
  lightGray: 'bg-neutral-100 border border-neutral-300 hover:border-primary hover:!bg-primary text-white font-medium ',
  'text-btn': 'text-neutral-800 hover:text-primary ',
  'red-text-btn': 'text-primary hover:text-primary-600',
  'sky-text-btn': 'text-sky hover:text-primary-600 font-semibold !text-sm',
  yellow: 'bg-yellow hover:!bg-primary text-black font-semibold hover:text-white',
  redOutline: 'border border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white'
}

const sizeClasses = {
  sm: 'py-2.5 px-6 text-xs/[18px]',
  md: 'py-3 px-6 text-base mxs:text-sm mxs:px-4',
  lg: 'py-[17px] px-6 text-lg leading-[100%] mxs:text-sm mxs:py-3 mxs:px-4'
}
const loadingClasses = 'opacity-1 cursor-wait'

function Button({ className = '', children, href, variant = 'primary', disabled, size = 'md', isLoading = false, ...props }) {
  const Tag = href ? Link : 'button'
  const variantClass = variantClasses[variant] || variantClasses.secondary
  const sizeClass = sizeClasses[size] || sizeClasses.md

  const disabledClasses = '!bg-neutral-200 !text-neutral-600 !cursor-not-allowed pointer-events-none'

  return (
    <Tag
      href={href}
      className={`${className} ${variantClass} ${sizeClass} ${disabled ? disabledClasses : ''} ${isLoading ? loadingClasses : ''} flex items-center justify-center relative rounded-lg transition-all duration-300 text-center focus-within:outline-0`}
      {...props}
    >
      <span className=" absolute top-2/4 left-2/4 -translate-x-2/4 -translate-y-2/4">{isLoading && <ButtonLoader />}</span>
      <span className={isLoading ? 'opacity-0 flex items-center justify-center gap-2' : 'flex items-center justify-center gap-2'}>{children}</span>
    </Tag>
  )
}
Button.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
  href: PropTypes.string,
  disabled: PropTypes.bool,
  isLoading: PropTypes.bool,
  variant: PropTypes.oneOf(['primary', 'secondary', 'sky', 'Darkgray', 'gray', 'lightGray', 'outline-btn', 'text-btn', 'red-text-btn', 'redGradient', 'yellow', 'redOutline', 'red-outline-btn']),
  size: PropTypes.oneOf(['sm', 'md', 'lg'])
}

export default Button
