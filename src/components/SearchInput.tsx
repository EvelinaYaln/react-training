import { memo, type FC } from 'react'

type Props = {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  search: string
}
export const SearchInput: FC<Props> = memo(({ handleChange, search }) => {
  return (
    <div style={{ marginTop: '10px' }}>
      <input
        value={search}
        onChange={handleChange}
        style={{ width: '250px' }}
      />
    </div>
  )
})
SearchInput.displayName = 'SearchInput'
