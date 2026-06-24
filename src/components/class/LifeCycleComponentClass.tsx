import React from 'react'
interface StateType {
  count: number
}
type PropsType = Record<string, never>
class LifeCycleComponent extends React.Component<PropsType, StateType> {
  constructor(props: PropsType) {
    super(props)
    this.state = {
      count: 0,
    }
  }
  componentDidMount() {
    fetch(
      'https://todo-redev.onrender.com/api/todos?completed=true&page=1&limit=10',
      { method: 'GET' }
    )
      .then((res) => res.json())
      .then((data) => console.log('Fetched:', data))
  }

  componentDidUpdate() {
    console.log('updated')
    console.log(this.state.count)
  }

  componentWillUnmount() {
    console.log('unmounted')
  }

  handleIncrement = () => {
    this.setState((prevState) => ({
      ...prevState,
      count: prevState.count + 1,
    }))
  }

  shouldComponentUpdate(_: PropsType, nextState: Readonly<StateType>): boolean {
    return nextState.count % 2 === 0
  }
  render() {
    return (
      <div>
        <button onClick={this.handleIncrement}>Increment count</button>
      </div>
    )
  }
}

export default LifeCycleComponent
