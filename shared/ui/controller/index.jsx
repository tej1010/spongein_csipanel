'use client'
import React from 'react'
import { Controller } from 'react-hook-form'
import PropTypes from 'prop-types'
import Input from '@/shared/ui/input'
import CustomSelect from '@/shared/ui/select'

const FormController = ({
  name,
  control,
  rules = {},
  component = 'input',
  label,
  customLabel,
  type = 'text',
  placeholder,
  disabled = false,
  required = false,
  parentClass = '',
  options = [],
  onInputChange,
  onMenuScrollToBottom,
  isClearable = false,
  ...rest
}) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => {
        const commonProps = {
          ...field,
          ...rest,
          parentClass,
          error: fieldState.error,
          disabled
        }

        if (component === 'select') {
          return (
            <CustomSelect
              {...commonProps}
              customLabel={customLabel || label}
              placeholder={placeholder}
              options={options}
              onInputChange={onInputChange}
              onMenuScrollToBottom={onMenuScrollToBottom}
              isClearable={isClearable}
            />
          )
        }

        return (
          <Input
            {...commonProps}
            label={label}
            type={type}
            placeholder={placeholder}
            required={required}
          />
        )
      }}
    />
  )
}

FormController.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  rules: PropTypes.object,
  component: PropTypes.oneOf(['input', 'select']),
  label: PropTypes.string,
  customLabel: PropTypes.string,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  parentClass: PropTypes.string,
  options: PropTypes.array,
  onInputChange: PropTypes.func,
  onMenuScrollToBottom: PropTypes.func,
  isClearable: PropTypes.bool
}

export default FormController
