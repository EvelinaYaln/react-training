import { useCallback, useState } from 'react'
import { CounterButton } from './components/CounterButton'
import { SearchInput } from './components/SearchInput'
import { ItemList } from './components/ItemList'
import { mockItems } from './constants'
import { withRenderTracker } from './withRenderTracker'

const CounterButtonWithTracker = withRenderTracker(CounterButton)
const SearchInputWithTracker = withRenderTracker(SearchInput)
const ItemListWithTracker = withRenderTracker(ItemList)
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
      <CounterButtonWithTracker handleIncrement={handleIncrement} />
      <SearchInputWithTracker handleChange={handleChange} search={search} />
      <ItemListWithTracker itemList={mockItems} search={search} />
    </>
  )
}

export default App
