export function Skeleton({ className }: { className: string }) {
  return <div className={`rounded bg-gray/50 motion-safe:animate-pulse ${className}`} />
}
