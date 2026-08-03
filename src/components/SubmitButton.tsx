import type { FC } from 'react'
import { SubmitButtonStyled } from './styles'

type SubmitButtonProps = {
  children: string
}
export const SubmitButton: FC<SubmitButtonProps> = ({ children }) => {
  return (
    <SubmitButtonStyled type="primary" htmlType="submit">
      {children}
    </SubmitButtonStyled>
  )
}
