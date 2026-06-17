import { useState } from 'react'

export const Counter = () => {
  const [count, setCount] = useState<number>(0)
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1)
  }
  return (
    <>
      <button onClick={handleIncrement}>Click</button>
      <div>{count}</div>
    </>
  )
}
