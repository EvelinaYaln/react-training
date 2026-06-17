import { useState } from 'react'

const COLORS = ['red', 'blue', 'pink', 'yellow'] as const
export const ColoredButton = () => {
  const [colorIndex, setColorIndex] = useState<number>(0)
  const handleChangeColor = () => {
    setColorIndex((prevIndex) =>
      prevIndex === COLORS.length - 1 ? 0 : prevIndex + 1
    )
  }
  return (
    <div style={{ marginTop: '25px' }}>
      <button
        style={{ backgroundColor: COLORS[colorIndex] }}
        onClick={handleChangeColor}
      >
        Change button color
      </button>
    </div>
  )
}
