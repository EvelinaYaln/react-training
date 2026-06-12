import type { FC } from 'react'

type Info = {
  name: string
  surname: string
  age: number
  email: string
}

type Props = {
  info: Info
}
export const UserCard: FC<Props> = ({ info }) => {
  const { name, surname, age, email } = info

  return (
    <div style={{ margin: '25px' }}>
      <h3>User Info</h3>
      <div>
        <p>Name: {name}</p>
        <p>Surname: {surname}</p>
        <p>Age: {age}</p>
        <p>Email: {email}</p>
      </div>
    </div>
  )
}
