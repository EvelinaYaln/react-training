import { memo, type FC } from 'react'

type Props = {
  task: string
}
export const TasksItem: FC<Props> = memo(({ task }) => {
  return <li> {task}</li>
})
