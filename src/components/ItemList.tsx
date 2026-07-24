import { memo, useMemo, type FC } from 'react'
import type { MockItem } from '../types'

type Props = {
  itemList: MockItem[]
  search: string
}

export const ItemList: FC<Props> = memo(({ itemList, search }) => {
  const filtredList = useMemo(() => {
    const cleanSearch = search.toLowerCase().trim()
    if (!cleanSearch) {
      return itemList
    }
    return itemList.filter(({ value }) =>
      value.toLowerCase().includes(search.toLowerCase())
    )
  }, [search, itemList])

  if (filtredList.length === 0) {
    return 'No resuls'
  }

  return (
    <ul>
      {filtredList.map(({ value, id }) => (
        <li key={id}>{value}</li>
      ))}
    </ul>
  )
})
ItemList.displayName = 'ItemList'
