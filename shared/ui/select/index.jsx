'use client'
import React, { forwardRef, useState, useRef } from 'react'
import { Controller, useWatch } from 'react-hook-form'
import Select from 'react-select'
import propTypes from 'prop-types'

const CustomSelect = forwardRef(({
  name,
  control,
  rules,
  className,
  parentClass,
  customLabel,
  disabled,
  placeholder,
  isMulti,
  options = [],
  value,
  onChange,
  storeCompleteObject = false,
  isLoading,
  onInputChange,
  required,
  onMenuScrollToBottom,
  error,
  ...rest
}, ref) => {
  const selectRef = useRef(null)
  const watchedValue = control && name ? useWatch({ control, name }) : undefined
  const currentValue = watchedValue !== undefined ? watchedValue : value

  const [menuIsOpen, setMenuIsOpen] = useState(undefined)

  const mapValue = () => {
    if (!currentValue) return isMulti ? [] : null
    if (isMulti) {
      return storeCompleteObject ? currentValue : currentValue.map(v => options.find(o => o.value === v)).filter(Boolean)
    } else {
      return storeCompleteObject ? currentValue : options.find(o => o.value === currentValue) || null
    }
  }
  const handleChange = (selected) => {
    const newValue = storeCompleteObject ? selected : isMulti ? selected?.map(s => s.value) || [] : selected?.value || null

    if (control && name) {
      return rest?.fieldOnChange ? rest.fieldOnChange(newValue) : null
    }

    if (typeof onChange === 'function') onChange(selected)
  }

  const renderSelect = (hasError = false) => (
    <Select
      ref={(el) => {
        selectRef.current = el
        if (ref) ref.current = el
      }}
      className={`${className} custom-select-container ${hasError ? 'error-state' : ''}`}
      classNamePrefix="custom-select"
      isDisabled={disabled}
      placeholder={placeholder}
      menuPlacement="auto"
      menuShouldScrollIntoView={false}
      isLoading={isLoading}
      isMulti={isMulti}
      menuIsOpen={menuIsOpen}
      onMenuOpen={() => setMenuIsOpen(true)}
      onMenuClose={() => setMenuIsOpen(false)}
      options={options}
      value={mapValue()}
      onChange={handleChange}
      onInputChange={onInputChange}
      onMenuScrollToBottom={onMenuScrollToBottom}
      styles={{
        menu: (p) => ({ ...p, maxHeight: 200 }),
        menuList: (p) => ({ ...p, maxHeight: 200, overflowY: 'auto' }),
        control: (base, state) => {
          const borderColor = hasError ? '#DC2626' : (state.isFocused ? '#262626' : '#D4D4D4')
          return {
            ...base,
            borderColor,
            boxShadow: state.isFocused && !hasError ? '0 0 0 1px #262626' : 'none'
          }
        }
      }}
      {...rest}
    />
  )

  return (
    <div className={parentClass || ''}>
      {customLabel && <label className="text-sm text-neutral-800 mb-1 block">{customLabel} {required && <span className="text-primary text-xs">*</span>}</label>}

      {control && name ? (
        <Controller name={name} control={control} rules={rules} render={({ field, fieldState }) => {
          rest.fieldOnChange = field.onChange
          const fieldError = fieldState?.error?.message || fieldState?.error || error
          const hasError = !!fieldError
          return (
            <>
              {renderSelect(hasError)}
              {fieldError && <p className="text-primary text-xs mt-1">{fieldError}</p>}
            </>
          )
        }} />
      ) : (
        <>
          {renderSelect(!!error)}
          {error && <p className="text-primary text-xs mt-1">{error}</p>}
        </>
      )}
    </div>
  )
})

CustomSelect.displayName = 'CustomSelect'

export default CustomSelect
CustomSelect.propTypes = {
  name: propTypes.string.isRequired,
  control: propTypes.object.isRequired,
  rules: propTypes.object.isRequired,
  className: propTypes.string,
  parentClass: propTypes.string,
  customLabel: propTypes.string,
  disabled: propTypes.bool,
  placeholder: propTypes.string,
  isMulti: propTypes.bool,
  options: propTypes.array.isRequired,
  value: propTypes.string,
  onChange: propTypes.func,
  storeCompleteObject: propTypes.bool,
  isLoading: propTypes.bool,
  onInputChange: propTypes.func,
  onMenuScrollToBottom: propTypes.func,
  error: propTypes.string,
  required: propTypes.bool
}
