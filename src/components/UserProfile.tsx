import { useState } from 'react'
import { UserInfo } from './UserInfo'

type User = {
  name: string
  age: number
  isActive: boolean
}
export const UserProfile = () => {
  const [count, setCount] = useState<number>(0)
  const [user, setUser] = useState<User>({
    name: 'Иван',
    age: 25,
    isActive: true,
  })

  const handleChangeName = () => {
    setUser((user) =>
      user.name === 'Иван'
        ? { ...user, name: 'Гена' }
        : { ...user, name: 'Иван' }
    )
  }

  const handleIncrementAge = () => {
    setUser((user) => ({ ...user, age: user.age + 1 }))
  }

  const handleChangeActivity = () => {
    setUser((user) => ({ ...user, isActive: !user.isActive }))
  }

  const handleIncrementCounter = () => {
    setCount((prevCount) => prevCount + 1)
  }

  return (
    <div style={{ width: '300px' }}>
      <p style={{ fontWeight: 'bold' }}>Профиль пользователя</p>
      <UserInfo user={user} />
      <button onClick={handleChangeName}>Сменить имя</button>
      <button onClick={handleIncrementAge}>Увеличить возраст</button>
      <button onClick={handleChangeActivity}>Переключить активность</button>

      <button onClick={handleIncrementCounter}>Counter</button>
      {count}
    </div>
  )
}
