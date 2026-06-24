import { useState, useEffect, type FC, memo, useRef } from 'react'
type PropsType = {
  count: number
}

// Я сделала таким образом решение с shouldComponentUpdate, передавая count пропсом в  Counter компонент и проверяя, четный он или нет, и если нет, то  Counter не ререндерится
const arePropsEqual = (_: PropsType, nextProps: PropsType) => {
  return nextProps.count % 2 !== 0
}
const Counter: FC<PropsType> = memo(({ count }) => {
  useEffect(() => {
    console.log(count)
  }, [count])
  return <p>Count: {count}</p>
}, arePropsEqual)

const LifeCycleComponent = () => {
  const [count, setCount] = useState<number>(0)
  useEffect(() => {
    fetch(
      'https://todo-redev.onrender.com/api/todos?completed=true&page=1&limit=10',
      { method: 'GET' }
    )
      .then((res) => res.json())
      .then((data) => console.log('Fetched:', data))
    return () => {
      console.log('unmounted')
    }
  }, [])

  const isFirstRender = useRef(true)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    console.log('updated')
    console.log(count)
  }, [count])

  const handleIncrement = () => {
    setCount((prev) => prev + 1)
  }

  return (
    <div>
      <Counter count={count} />
      <button onClick={handleIncrement}>Increment count</button>
    </div>
  )
}

export default LifeCycleComponent
