import React from 'react'

type Variant = 'primary' | 'accent' | 'ghost' | 'danger' | 'success'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  block?: boolean
}

const BASE = 'inline-flex items-center justify-center gap-2 rounded-btn font-semibold min-h-[48px] px-5 py-3 transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-[17px]'

const V: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-[#162052]',
  accent: 'bg-accent text-white hover:bg-[#c87600]',
  ghost: 'bg-surface border-2 border-line text-ink hover:border-primary',
  danger: 'bg-danger text-white hover:bg-[#8e2121]',
  success: 'bg-success text-white hover:bg-[#166438]'
}

export function Button({ variant = 'primary', block, className = '', children, ...rest }: Props) {
  return (
    <button
      className={`${BASE} ${V[variant]} ${block ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
