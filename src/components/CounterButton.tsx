import { memo, type FC } from 'react'

type Props = {
  handleIncrement: () => void
}

export const CounterButton: FC<Props> = memo(({ handleIncrement }) => {
  return (
    <>
      <button onClick={handleIncrement}>+1 </button>
    </>
  )
})
CounterButton.displayName = 'CounterButton'
