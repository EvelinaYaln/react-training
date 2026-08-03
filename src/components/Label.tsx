import type { FC } from 'react'
import { StyledLabel } from './styles'

type LabelProps = {
  children: string
  id: string
}

export const Label: FC<LabelProps> = ({ children, id }) => {
  return <StyledLabel htmlFor={id}>{children}</StyledLabel>
}
