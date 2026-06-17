import { useState } from 'react'

export const ShowText = () => {
  const [isShow, setIsShow] = useState<boolean>(false)
  const handleShow = () => {
    setIsShow((prev) => !prev)
  }
  return (
    <div style={{ marginTop: '25px' }}>
      <button onClick={handleShow}>Show Text</button>
      {isShow && <p>Some Text</p>}
    </div>
  )
}
