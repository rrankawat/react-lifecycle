import { Component } from 'react'

class LifecycleLoggerClass extends Component {
  constructor(props) {
    super(props)
    console.log('Component init...')

    this.state = {
      count: 0,
    }
  }

  componentDidMount() {
    console.log('Component mounted...')
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log('Component updated...')
    }
  }

  componentWillUnmount() {
    console.log('Component unmount...')
  }

  incrementCount = () => {
    this.setState(prevState => ({
      count: prevState.count + 1,
    }))
  }

  render() {
    return (
      <div className='logger-container'>
        <h2>Lifecycle Logger (Class Component)</h2>
        <p>{this.state.count}</p>

        <button onClick={this.incrementCount}>Update</button>
      </div>
    )
  }
}

export default LifecycleLoggerClass
