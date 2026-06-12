import type { FC } from 'react'

type Props = {
  personName: string
}
export const GreetingMessage: FC<Props> = ({ personName }) => {
  return <div>Hello, {personName}</div>
}
