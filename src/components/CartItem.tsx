import { memo, type FC } from 'react'
import type { CartItem as CartItemType } from '../types'

type CartItemProps = {
  cartItem: CartItemType
  incrementItemCount: (id: number) => void
  deleteCartItem: (id: number) => void
}

export const CartItem: FC<CartItemProps> = memo(
  ({ cartItem, incrementItemCount, deleteCartItem }) => {
    console.log('rer')
    return (
      <div
        key={cartItem.id}
        style={{ display: 'flex', gap: '10px', marginTop: '10px' }}
      >
        {cartItem.title} (Кол-во: {cartItem.count})
        <button onClick={() => incrementItemCount(cartItem.id)}>+1</button>
        <button onClick={() => deleteCartItem(cartItem.id)}>Удалить</button>
      </div>
    )
  }
)
