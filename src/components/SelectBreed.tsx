import { useEffect, type FC } from 'react'
import { useDogsApi } from '../hooks/useDogsApi'
import type { ApiStateType, BreedsAllType } from '../types/types'

type PropsType = {
  breedsInitial: BreedsAllType | null
  setApiState: React.Dispatch<React.SetStateAction<ApiStateType<string[]>>>
  amount: string
  breed: string
  setBreed: React.Dispatch<React.SetStateAction<string>>
}
const SelectBreed: FC<PropsType> = ({
  breedsInitial,
  setApiState,
  amount,
  breed,
  setBreed,
}) => {
  const { fetchDogs, fetchDogsByBreed } = useDogsApi()
  const breedsInitialArr = Object.keys(breedsInitial || {})

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setBreed(e.target.value)
  }
  useEffect(() => {
    if (breed) {
      fetchDogsByBreed(setApiState, breed, +amount)
    } else {
      fetchDogs(+amount, setApiState)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [breed])

  return (
    <div className="select-breed-container">
      Порода:
      <select value={breed} onChange={handleSelect} style={{ width: '200px' }}>
        <option value="">Все породы</option>
        {breedsInitialArr?.map((breed, i) => (
          <option value={breed} key={i}>
            {breed}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SelectBreed
