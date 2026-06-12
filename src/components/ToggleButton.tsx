import type { FC } from 'react'

type Props = {
  isActive: boolean
}
export const ToggleButton: FC<Props> = ({ isActive }) => {
  const color = isActive ? 'green' : 'red'
  return (
    <button
      style={{ backgroundColor: color, color: 'white' }}
      disabled={!isActive}
      onClick={() => console.log('clicked')}
    >
      {isActive ? 'Active' : 'Disabled'}
    </button>
  )
}
