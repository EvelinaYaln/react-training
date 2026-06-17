import type { FC } from 'react'

type Props = {
  name: string
  counter: number
}

export const ChildComponent: FC<Props> = ({ name, counter }) => {
  return (
    <div>
      <p>
        Привет, {name}. Текущий счетчик: {counter}
      </p>
    </div>
  )
}
