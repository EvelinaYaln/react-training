import { useState } from 'react'

type User = {
  name: string
  age: number
  isActive: boolean
}
export const UserProfile = () => {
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
  const activity = user.isActive
    ? 'Пользователь активен'
    : 'Пользователь неактивен'
  return (
    <div style={{ width: '300px' }}>
      <p style={{ fontWeight: 'bold' }}>Профиль пользователя</p>
      <p>Имя: {user.name}</p>
      <p>Возраст: {user.age}</p>

      <p>Статус: {activity}</p>
      <button onClick={handleChangeName}>Сменить имя</button>
      <button onClick={handleIncrementAge}>Увеличить возраст</button>
      <button onClick={handleChangeActivity}>Переключить активность</button>
    </div>
  )
}
