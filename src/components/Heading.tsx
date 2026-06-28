import type { FC } from 'react'

type PropsType = {
  heading: string
}
const Heading: FC<PropsType> = ({ heading }) => {
  return (
    <>
      <h2>{heading}</h2>
    </>
  )
}

export default Heading
