import { useState } from 'react'
import { TasksItem } from './TaskItem'

const NewTasksList = [
  'Отдохнуть',
  'Приготовить обед',
  'Убрать квартиру',
  'Поучиться',
]
type TasksListType = string[]
export const TasksList = () => {
  const [tasks, setTasks] = useState<TasksListType>([
    'Купить хлеб',
    'Погулять с собакой',
  ])

  const handleAddNewTask = () => {
    const randomTask =
      NewTasksList[Math.floor(Math.random() * NewTasksList.length)]
    setTasks([...tasks, randomTask])
  }

  const handleRemoveLastTask = () => {
    const newTasks = [...tasks]
    newTasks.pop()
    setTasks(newTasks)
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <p style={{ fontWeight: 'bold' }}>Список задач</p>
      <ul>
        {tasks.map((task, i) => (
          <TasksItem task={task} key={i} />
        ))}
      </ul>
      <button onClick={handleAddNewTask}>Добавить задачу</button>
      <button onClick={handleRemoveLastTask} disabled={tasks.length === 0}>
        Удалить последнюю задачу
      </button>
    </div>
  )
}
