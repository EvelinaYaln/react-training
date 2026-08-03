import type { FC } from 'react'
import { Modal } from 'antd'
import type { FormValuesType } from '../types'

type ModalSuccessType = {
  isModalOpen: boolean
  handleCloseModal: () => void
  values: FormValuesType
}
export const ModalSuccess: FC<ModalSuccessType> = ({
  isModalOpen,
  handleCloseModal,
  values,
}) => {
  const valuesInJSON = JSON.stringify(values)

  return (
    <Modal
      title="Успешно зарегистрировано"
      closable={{ 'aria-label': 'Custom Close Button' }}
      open={isModalOpen}
      onOk={handleCloseModal}
      onCancel={handleCloseModal}
    >
      {valuesInJSON}
    </Modal>
  )
}
