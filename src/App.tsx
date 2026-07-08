import { useRef, useState } from 'react'
import { List } from './components/List'
import type { ListItem } from './types'

function App() {
  const [value, setValue] = useState<string>('')
  const [listItem, setListItem] = useState<ListItem[]>([])
  const ref = useRef<HTMLInputElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }

  const addFocus = () => {
    if (ref.current) {
      ref.current.focus()
    }
  }

  const addItem = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setListItem((items) => [
        ...items,
        { value: value, id: crypto.randomUUID() },
      ])
      setValue('')
    }
  }

  return (
    <>
      <input
        value={value}
        onChange={handleChange}
        ref={ref}
        onKeyDown={addItem}
      />
      <button onClick={addFocus} style={{ marginLeft: '10px' }}>
        Add focus
      </button>
      <List list={listItem} setListItem={setListItem} />
    </>
  )
}

export default App
