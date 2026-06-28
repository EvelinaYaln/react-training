import type { Dispatch, FC, SetStateAction } from 'react'
import { useDogsApi } from '../hooks/useDogsApi'
import type { ApiStateType } from '../types/types'

type PropsType = {
  amount: string
  setAmount: Dispatch<SetStateAction<string>>
  setApiState: React.Dispatch<React.SetStateAction<ApiStateType<string[]>>>
  isLoading: boolean
  setCounter: Dispatch<SetStateAction<number>>
  breed: string
}
const ShowAmount: FC<PropsType> = ({
  amount,
  setAmount,
  setApiState,
  isLoading,
  setCounter,
  breed,
}) => {
  const { fetchDogs, fetchDogsByBreed } = useDogsApi()
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value)
  }

  const updateDogsList = () => {
    if (breed) {
      fetchDogsByBreed(setApiState, breed, +amount)
    } else {
      fetchDogs(+amount, setApiState)
    }
    setCounter((prevCounter) => prevCounter + 1)
  }

  return (
    <div className="show-amount-container">
      Показать
      <input
        value={amount}
        onChange={handleChange}
        type="number"
        style={{ width: '100px' }}
      />
      <button onClick={updateDogsList} disabled={amount === '' || isLoading}>
        Обновить
      </button>
    </div>
  )
}

export default ShowAmount
