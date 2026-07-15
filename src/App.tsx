import { useCallback, useState } from 'react'
import { CounterButton } from './components/CounterButton'
import { SearchInput } from './components/SearchInput'
import { ItemList } from './components/ItemList'
import { mockItems } from './constants'

function App() {
  const [count, setCount] = useState<number>(0)
  const [search, setSearch] = useState<string>('')

  const handleIncrement = useCallback(() => {
    setCount((prevCount) => prevCount + 1)
  }, [])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }, [])

  return (
    <>
      {count}
      <CounterButton handleIncrement={handleIncrement} />
      <SearchInput handleChange={handleChange} search={search} />
      <ItemList itemList={mockItems} search={search} />
    </>
  )
}

export default App
