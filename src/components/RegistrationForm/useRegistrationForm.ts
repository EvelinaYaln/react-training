import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { schema } from '../../validation-schemas'

export const useRegistrationForm = () => {
  const {
    getValues,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      userName: '',
      email: '',
      password: '',
      approvePassword: '',
      birthDate: '',
      gender: '',
      tel: '',
    },
    mode: 'onChange',
  })
  return { control, handleSubmit, errors, getValues }
}
