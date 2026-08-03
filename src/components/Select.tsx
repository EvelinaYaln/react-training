import type { FC } from 'react'
import { Select } from 'antd'
import { Controller, type Control, type FieldErrors } from 'react-hook-form'
import { Label } from './Label'
import type { FormValuesType } from '../types'
import { Error, InputWrapper } from './styles'

type Option = {
  value: string
  label: string
}

type RegFormInputProps = {
  control: Control<FormValuesType>
  errors: FieldErrors<FormValuesType>
  name: keyof FormValuesType
  labelName: string
  options?: Option[]
}
export const RegFormSelect: FC<RegFormInputProps> = ({
  control,
  errors,
  name,
  labelName,
  options,
}) => {
  return (
    <InputWrapper>
      <Label id={name}>{labelName}</Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            {...field}
            id={name}
            status={errors[name] ? 'error' : ''}
            options={options}
          />
        )}
      />
      <Error>{errors[name] && errors[name].message}</Error>
    </InputWrapper>
  )
}
