import { CollapsedLayout } from '@/components/book/CollapsedLayout'
import { Skeleton } from '@/components/ui/Skeleton'

const ACTION_CLASS_NAME = 'h-12 flex-1 rounded-lg sm:w-[115px] sm:flex-none'

/** 응답이 빠르면 깜빡이지 않도록, 자리는 바로 차지하되 조금 늦게 나타난다. */
export function BookListSkeleton({ count }: { count: number }) {
  return (
    <div role="progressbar" aria-label="불러오는 중" className="motion-safe:animate-fade-in-delayed">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} data-testid="book-skeleton" className="border-b border-gray">
          <CollapsedLayout
            cover={<Skeleton className="size-full" />}
            titleAndAuthors={
              <div className="flex min-w-0 flex-col lg:flex-1 lg:flex-row lg:items-center lg:gap-4">
                <Skeleton className="my-1 h-4.5 w-40 max-w-full" />
                <Skeleton className="my-1 h-3.5 w-24" />
              </div>
            }
            price={<Skeleton className="h-4.5 w-[75px]" />}
            actions={
              <>
                <Skeleton className={ACTION_CLASS_NAME} />
                <Skeleton className={ACTION_CLASS_NAME} />
              </>
            }
          />
        </div>
      ))}
    </div>
  )
}
