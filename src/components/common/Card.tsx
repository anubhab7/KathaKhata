import React from 'react'

export function Card({ className = '', children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`bg-surface border border-line rounded-card p-5 shadow-[0_1px_2px_rgba(26,26,46,0.04)] ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
