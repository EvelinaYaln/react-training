import type { FC } from 'react'
import './styles.css'

type PropsType = {
  dogs: string[] | null
  isLoading: boolean
  error: string | null
}

const DogPhotoGrid: FC<PropsType> = ({ dogs, isLoading, error }) => {
  if (isLoading) {
    return 'Загрузка...'
  }

  if (error) {
    return <div>Ошибка: {error}</div>
  }

  return (
    <>
      <div className="gallery-grid">
        {dogs?.map((dog, i) => (
          <div key={i} className="gallery-item">
            <img src={dog} alt={dog}/>
          </div>
        ))}
      </div>
    </>
  )
}

export default DogPhotoGrid
