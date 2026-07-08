import { type FC } from 'react'
import type { ListItem } from '../types'

type List = {
  list: ListItem[]
  setListItem: React.Dispatch<React.SetStateAction<ListItem[]>>
}

export const List: FC<List> = ({ list, setListItem }) => {
  const changeItem = (itemId: string) => {
    const newList = list.map((item) => {
      return item.id === itemId ? { ...item, value: `!!!${item.value}` } : item
    })
    setListItem(newList)
  }
  return (
    <ul>
      {list.map((listItem) => (
        <li key={listItem.id} style={{ marginTop: '5px' }}>
          {listItem.value}
          <button
            onClick={() => changeItem(listItem.id)}
            style={{ marginLeft: '10px' }}
          >
            Add !!!
          </button>
        </li>
      ))}
    </ul>
  )
}
