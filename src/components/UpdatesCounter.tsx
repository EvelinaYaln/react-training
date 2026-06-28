import type { FC } from 'react'

type PropsType = {
  counter: number
}
const UpdatesCounter: FC<PropsType> = ({ counter }) => {
  return (
    <p className="updates-counter-container">
      Картинки обновлены {counter} раз(а)
    </p>
  )
}

export default UpdatesCounter
