import type { FC } from 'react'
import { Controller, type Control, type FieldErrors } from 'react-hook-form'
import { Label } from './Label'
import type { FormValuesType } from '../types'
import { StyledInput, Error, InputWrapper } from './styles'

type RegFormInputProps = {
  control: Control<FormValuesType>
  errors: FieldErrors<FormValuesType>
  name: keyof FormValuesType
  labelName: string
}
export const RegFormInput: FC<RegFormInputProps> = ({
  control,
  errors,
  name,
  labelName,
}) => {
  return (
    <InputWrapper>
      <Label id={name}>{labelName}</Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <StyledInput
            {...field}
            id={name}
            status={errors[name] ? 'error' : ''}
          />
        )}
      />
      <Error>{errors[name] && errors[name].message}</Error>
    </InputWrapper>
  )
}
