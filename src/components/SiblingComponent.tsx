import { useState } from 'react'

export const SiblingComponent = () => {
  const [text, setText] = useState<string>('Some text')

  const handleChange = () => {
    setText('REDEV')
  }

  return (
    <div>
      <p>{text}</p>
      <button onClick={handleChange}>Изменить текст</button>
    </div>
  )
}
