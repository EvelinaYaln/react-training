import { useState } from 'react'

export const Input = () => {
  const [value, setValue] = useState<string>('')
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }
  return (
    <div style={{ marginTop: '25px' }}>
      <input value={value} onChange={handleChange} />
      <p>{value}</p>
    </div>
  )
}
