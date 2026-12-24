import type { ComponentProps } from 'react'

const VARIANTS = {
  primary: 'bg-primary text-white hover:bg-primary-hover',
  gray: 'bg-light-gray text-content-secondary hover:bg-gray/70 hover:text-content-primary',
  outline: 'border border-content-subtitle text-content-subtitle hover:bg-light-gray',
}

const SIZES = {
  md: 'h-12 text-caption',
  sm: 'h-9 text-body2',
}

interface ButtonStyleProps {
  variant?: keyof typeof VARIANTS
  size?: keyof typeof SIZES
  /** 너비와 여백 등 배치에만 사용한다. 색상과 크기는 variant와 size로 정한다. */
  className?: string
}

function getButtonClassName({
  variant = 'primary',
  size = 'md',
  className = '',
}: ButtonStyleProps) {
  return `inline-flex items-center justify-center gap-1.5 rounded-lg transition-colors ${VARIANTS[variant]} ${SIZES[size]} ${className}`
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<'button'> & ButtonStyleProps) {
  return (
    <button type="button" className={getButtonClassName({ variant, size, className })} {...props} />
  )
}

/** 버튼 모양의 외부 링크. 항상 새 탭으로 연다. */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ComponentProps<'a'> & ButtonStyleProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={getButtonClassName({ variant, size, className })}
      {...props}
    >
      {children}
    </a>
  )
}
