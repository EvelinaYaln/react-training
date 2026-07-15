import { memo, type FC } from 'react'

type UserInfo = {
  name: string
  age: number
  isActive: boolean
}
type User = {
  user: UserInfo
}

export const UserInfo: FC<User> = memo(({ user }) => {
  const activity = user.isActive
    ? 'Пользователь активен'
    : 'Пользователь неактивен'

  console.log('rerender')
  return (
    <div style={{ width: '300px' }}>
      <p>Имя: {user.name}</p>
      <p>Возраст: {user.age}</p>

      <p>Статус: {activity}</p>
    </div>
  )
})
