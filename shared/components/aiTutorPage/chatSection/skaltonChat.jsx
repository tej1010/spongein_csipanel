import React from 'react'
import propTypes from 'prop-types'

export default function ChatMessageSkeleton({ count = 3, forUser = true }) {
  const items = Array.from({ length: count })

  return (
    <div className="space-y-4">
      {items.map((_, i) => (
        <div key={i} className={`flex ${forUser ? 'justify-end pr-4' : 'justify-start pl-4'}`}>
          {/* container that mimics your original structure */}
          <div className={`w-full max-w-[820px] ${forUser ? 'pl-20 sm:pl-16 mxs:pl-10' : 'pr-20 sm:pr-16 mxs:pr-10'}`}>
            <div className={`flex items-start gap-3`}>
              {/* If bot (left avatar) render avatar first */}
              {!forUser && (
                <div className="w-9 h-9 rounded-full bg-neutral-200 flex-shrink-0 animate-pulse" />
              )}

              <div className="flex-1">
                <div className="p-3 bg-neutral-100 rounded-lg text-sm text-white w-full">
                  <div className="h-4 bg-neutral-200 rounded w-3/4 mb-2 animate-pulse" />
                  <div className="h-3 bg-neutral-200 rounded w-5/6 mb-1 animate-pulse" />
                  <div className="h-3 bg-neutral-200 rounded w-1/2 animate-pulse" />
                </div>
              </div>

              {/* If user (avatar on right) render avatar last */}
              {forUser && (
                <div className="w-9 h-9 rounded-full bg-neutral-200 flex-shrink-0 animate-pulse" />
              )}
            </div>

            {/* timestamp placeholder */}
            <div className="mt-2">
              <div className="h-3 w-16 bg-neutral-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

ChatMessageSkeleton.propTypes = {
  count: propTypes.number,
  forUser: propTypes.bool
}
