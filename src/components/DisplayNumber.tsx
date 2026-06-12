import type { FC } from 'react'

type Props = {
  number: number
}
export const DisplayNumber: FC<Props> = ({ number }) => {
  return <div>{number}</div>
}
