import { RegFormInput } from './components/RegFormInput'
import { RegFormSelect } from './components/Select'

export const genderOptions = [
  { value: 'female', label: 'Женский' },
  { value: 'male', label: 'Мужской' },
]

export const registrationFormConfig = [
  {
    name: 'userName',
    labelName: 'Имя пользователя',
    type: 'text',
  },
  {
    name: 'email',
    labelName: 'Электронная почта',
    type: 'text',
  },
  {
    name: 'password',
    labelName: 'Пароль',
    type: 'text',
  },
  {
    name: 'approvePassword',
    labelName: 'Подтверждение пароля',
    type: 'text',
  },
  {
    name: 'birthDate',
    labelName: 'Дата рождения',
    type: 'text',
  },
  {
    name: 'gender',
    labelName: 'Пол',
    type: 'select',
    options: genderOptions,
  },
  {
    name: 'tel',
    labelName: 'Номер телефона',
    type: 'text',
  },
] as const

export const FIELD_COMPONENTS = {
  text: RegFormInput,
  select: RegFormSelect,
}
