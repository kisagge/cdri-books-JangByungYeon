export function Loading() {
  return (
    <div role="progressbar" aria-label="불러오는 중" className="flex justify-center py-10">
      <span className="size-8 animate-spin rounded-full border-3 border-light-gray border-t-primary" />
    </div>
  )
}
