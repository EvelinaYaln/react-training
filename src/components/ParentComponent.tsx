import { useState } from 'react'
import { ChildComponent } from './ChildComponent'
import { SiblingComponent } from './SiblingComponent'

export const ParentComponent = () => {
  const [counter, setCounter] = useState(0)

  const handleIncrement = () => {
    setCounter((prevCounter) => prevCounter + 1)
  }

  const handleDecrement = () => {
    setCounter((prevCounter) => (prevCounter > 0 ? prevCounter - 1 : 0))
  }

  const handleReset = () => {
    setCounter(0)
  }

  const handleRandom = () => {
    const randomValue = Math.floor(Math.random() * 10) + 1
    setCounter(randomValue)
  }
  return (
    <div>
      <button onClick={handleIncrement}>Увеличить</button>
      <button onClick={handleReset}>Сбросить</button>
      <button onClick={handleRandom}>Случайное значение</button>
      <button onClick={handleDecrement}>Уменьшить</button>
      <div>{counter}</div>
      <ChildComponent name={'Боря'} counter={counter} />
      <SiblingComponent />
    </div>
  )
}
