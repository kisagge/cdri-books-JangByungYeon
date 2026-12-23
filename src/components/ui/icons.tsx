import type { SVGProps } from 'react'

function StrokeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    />
  )
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <StrokeIcon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </StrokeIcon>
  )
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </StrokeIcon>
  )
}

export function ChevronIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <StrokeIcon {...props}>
      <path d="m5 9 7 7 7-7" />
    </StrokeIcon>
  )
}

interface HeartIconProps extends SVGProps<SVGSVGElement> {
  isFilled: boolean
}

export function HeartIcon({ isFilled, ...props }: HeartIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      strokeLinejoin="round"
      aria-hidden
      // 비어 있을 때도 어두운 표지 위에서 보이도록 안쪽을 흰색으로 채운다.
      fill={isFilled ? 'var(--color-red)' : 'var(--color-white)'}
      stroke={isFilled ? 'var(--color-red)' : 'var(--color-content-subtitle)'}
      {...props}
    >
      <path d="M12 21C5.5 16 2 12.4 2 8.4 2 5.4 4.3 3 7.2 3 9.1 3 10.9 4 12 5.7 13.1 4 14.9 3 16.8 3 19.7 3 22 5.4 22 8.4 22 12.4 18.5 16 12 21Z" />
    </svg>
  )
}

export function BookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden {...props}>
      <circle cx="40" cy="40" r="40" fill="#86C4CC" />
      <path d="M26 18h-2a5 5 0 0 0-5 5l-1 32h8V18Z" fill="#35495E" />
      <path d="M26 18h30l6 34H24l2-34Z" fill="#FBD75B" />
      <path d="M22 52h39a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H22a5 5 0 0 1 0-10Z" fill="#fff" />
    </svg>
  )
}
