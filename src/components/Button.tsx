import type { ComponentProps } from 'react'

const BASE = 'inline-flex h-12 items-center justify-center gap-1.5 rounded-lg text-caption'

const VARIANTS = {
  primary: 'bg-primary text-white',
  gray: 'bg-light-gray text-content-secondary',
}

interface VariantProps {
  variant?: keyof typeof VARIANTS
}

export function Button({ variant = 'primary', className = '', ...props }: ComponentProps<'button'> & VariantProps) {
  return <button type="button" className={`${BASE} ${VARIANTS[variant]} ${className}`} {...props} />
}

/** 버튼 모양의 외부 링크. 항상 새 탭으로 연다. */
export function ButtonLink({ variant = 'primary', className = '', ...props }: ComponentProps<'a'> & VariantProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${BASE} ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}
