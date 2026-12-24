import { memo } from 'react'
import type { Book } from '@/api/books'
import { CollapsedBook } from '@/components/book/CollapsedBook'
import { ExpandedBook } from '@/components/book/ExpandedBook'
import { useAccordion } from '@/hooks/useAccordion'

interface BookItemProps {
  book: Book
  isFavorite: boolean
  onToggleFavorite: (book: Book) => void
}

/** 무한 스크롤로 목록이 늘어날 때 기존 항목은 다시 그리지 않는다. */
export const BookItem = memo(function BookItem({
  book,
  isFavorite,
  onToggleFavorite,
}: BookItemProps) {
  const { containerRef, triggerRef, isExpanded, toggle } = useAccordion<HTMLLIElement>()
  const View = isExpanded ? ExpandedBook : CollapsedBook

  return (
    // content-visibility: 화면 밖 항목은 그리지 않아, 목록이 길어도 펼침 애니메이션이 끊기지 않는다.
    // 그려지기 전에는 contain-intrinsic-size의 높이로 자리를 잡는다. clip-margin은 포커스 테두리가 잘리지 않게 한다.
    <li
      ref={containerRef}
      className="border-b border-gray [contain-intrinsic-size:auto_167px] [content-visibility:auto] [overflow-clip-margin:4px] sm:[contain-intrinsic-size:auto_103px] lg:[contain-intrinsic-size:auto_100px]"
    >
      <View
        book={book}
        isFavorite={isFavorite}
        onToggleFavorite={() => onToggleFavorite(book)}
        toggleRef={triggerRef}
        onToggle={toggle}
      />
    </li>
  )
})
