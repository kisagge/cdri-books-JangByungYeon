import likeFill from '@/assets/icons/like-fill.svg'
import likeLine from '@/assets/icons/like-line.svg'

const SIZES = {
  sm: { button: 'size-7 pr-px', icon: 'size-[13px]' },
  lg: { button: 'size-12 p-2', icon: 'size-6' },
}

interface FavoriteButtonProps {
  title: string
  isFavorite: boolean
  size: keyof typeof SIZES
  onClick: () => void
}

/** 표지의 오른쪽 위에 겹쳐 놓는 하트. 누르기 쉽도록 아이콘보다 넓은 영역을 차지한다. */
export function FavoriteButton({ title, isFavorite, size, onClick }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      aria-label={`${title} 찜하기`}
      aria-pressed={isFavorite}
      className={`absolute top-0 right-0 flex items-start justify-end ${SIZES[size].button}`}
      onClick={onClick}
    >
      <img src={isFavorite ? likeFill : likeLine} alt="" className={SIZES[size].icon} />
    </button>
  )
}
