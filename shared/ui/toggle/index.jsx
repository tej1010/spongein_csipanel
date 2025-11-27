import React from 'react'
import PropTypes from 'prop-types'

function Toggle({ checked, onChange }) {
  return (
    <label className="inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked || false}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <div
        className="relative w-10 h-6 bg-neutral-300 peer-focus:outline-none peer-focus:ring-0 rounded-full peer
        peer-checked:after:translate-x-[calc(100%-2px)]
        after:content-[''] after:absolute after:top-[3px] after:start-[3px] after:bg-white after:rounded-full after:h-[18px] after:w-[18px] after:transition-all
        peer-checked:bg-primary"
      ></div>
    </label>
  )
}

Toggle.propTypes = {
  checked: PropTypes.bool.isRequired, // must be true/false
  onChange: PropTypes.func.isRequired // callback when toggled
}

export default Toggle
