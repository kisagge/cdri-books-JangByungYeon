import { useEffect } from 'react'

/** 화면의 제목. 브라우저 탭 제목도 함께 바꾼다. */
export function PageTitle({ children }: { children: string }) {
  useEffect(() => {
    document.title = `${children} | CERTICOS BOOKS`
  }, [children])

  return <h1 className="text-title2 text-content-title">{children}</h1>
}
