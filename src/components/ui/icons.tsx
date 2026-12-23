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
