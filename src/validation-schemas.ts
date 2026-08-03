import * as yup from 'yup'

export const schema = yup
  .object({
    userName: yup.string().required('Поле обязательно для заполнения'),
    email: yup
      .string()
      .required('Поле обязательно для заполнения')
      .email('Неверный формат электронной почты'),
    password: yup
      .string()
      .required('Поле обязательно для заполнения')
      .min(6, 'Пароль должен содержать минимум 6 символов')
      .matches(
        /[A-ZА-Я]/,
        'Пароль должен содержать хотя бы одну заглавную букву'
      ),
    approvePassword: yup
      .string()
      .transform((value) => (value === '' ? undefined : value))
      .required('Подтвердите пароль')
      .when('password', {
        is: (val: string) => val && val.length > 0,
        then: (schema) =>
          schema.oneOf([yup.ref('password')], 'Пароли не совпадают'),
      }),
    birthDate: yup.string().required('Поле обязательно для заполнения'),
    gender: yup.string().required('Поле обязательно для заполнения'),
    tel: yup.string().required('Поле обязательно для заполнения'),
  })
  .required()
