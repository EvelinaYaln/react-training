import type { FC } from 'react'

type Props = {
  handleFn: (Date) => void
}
export const CheckCurrentDate: FC<Props> = ({ handleFn }) => {
  const passDate = () => {
    handleFn(new Date())
  }
  return (
    <div>
      <button onClick={passDate}>Button</button>
    </div>
  )
}
