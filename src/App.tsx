import {
  DisplayNumber,
  GreetingMessage,
  ToggleButton,
  UserCard,
  CheckCurrentDate,
  SkillSetList,
} from './components'

function App() {
  const info = {
    name: 'Vasya',
    surname: 'Pupkin',
    age: 25,
    email: 'pupkin@gmail.com',
  }

  const handleFn = (date: Date) => {
    console.log(date)
  }
  return (
    <>
      <DisplayNumber number={1} />
      <GreetingMessage personName={'Anna'} />
      <ToggleButton isActive={false} />
      <UserCard info={info} />
      <CheckCurrentDate handleFn={handleFn} />
      <SkillSetList skillsList={['JS', 'CSS', 'HTML', 'React']} />
    </>
  )
}

export default App
