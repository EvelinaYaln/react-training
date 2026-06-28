import { useEffect, useState } from 'react'

import Heading from './Heading'
import DogPhotoGrid from './DogPhotoGrid'
import ShowAmount from './ShowAmount'
import UpdatesCounter from './UpdatesCounter'

import { useDogsApi } from '../hooks/useDogsApi'
import type { ApiStateType, BreedsAllType } from '../types/types'
import SelectBreed from './SelectBreed'

const DogsGallery = () => {
  const { fetchDogs, fetchBreedsList } = useDogsApi()
  const [apiState, setApiState] = useState<ApiStateType<string[]>>({
    data: null,
    loading: true,
    error: null,
  })
  const [breedsApiState, setBreedsApiState] = useState<
    ApiStateType<BreedsAllType>
  >({
    data: null,
    loading: true,
    error: null,
  })
  const [amount, setAmount] = useState<string>('3')
  const [counter, setCounter] = useState<number>(0)
  const [breed, setBreed] = useState('')

  useEffect(() => {
    fetchDogs(+amount, setApiState)
    fetchBreedsList(setBreedsApiState)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="gallery-container">
      <Heading heading="Галерея собак" />
      <UpdatesCounter counter={counter} />
      <SelectBreed
        breedsInitial={breedsApiState.data}
        setApiState={setApiState}
        amount={amount}
        breed={breed}
        setBreed={setBreed}
      />
      <ShowAmount
        amount={amount}
        setAmount={setAmount}
        setApiState={setApiState}
        isLoading={apiState.loading}
        setCounter={setCounter}
        breed={breed}
      />
      <DogPhotoGrid
        dogs={apiState.data}
        isLoading={apiState.loading}
        error={apiState.error}
      />
    </div>
  )
}

export default DogsGallery
