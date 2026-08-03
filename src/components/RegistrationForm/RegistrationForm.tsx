import { useState } from 'react'
import { useRegistrationForm } from './useRegistrationForm'
import { SubmitButton } from '../SubmitButton'
import { ModalSuccess } from '../Modal'
import { FIELD_COMPONENTS, registrationFormConfig } from '../../config'
import { StyledHeading } from '../styles'

export const RegistrationForm = () => {
  const { errors, handleSubmit, control, getValues } = useRegistrationForm()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const values = getValues()

  const handleShowModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const onSubmit = () => {
    handleShowModal()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <StyledHeading>Форма регистрации</StyledHeading>

      {registrationFormConfig.map(({ name, labelName, type, ...rest }) => {
        const Component = FIELD_COMPONENTS[type]
        return (
          <Component
            key={name}
            name={name}
            labelName={labelName}
            control={control}
            errors={errors}
            {...rest}
          />
        )
      })}

      <SubmitButton>Зарегистрироваться</SubmitButton>
      <ModalSuccess
        handleCloseModal={handleCloseModal}
        isModalOpen={isModalOpen}
        values={values}
      />
    </form>
  )
}
