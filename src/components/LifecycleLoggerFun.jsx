import { useState, useEffect } from 'react'

const LifecycleLoggerFun = () => {
  const [count, setCount] = useState(0)

  // ComponentDidMount
  useEffect(() => {
    console.log('Component mounted...')

    // ComponentWillUnmount
    return () => {
      console.log('Component unmounted...')
    }
  }, [])

  // ComponentDidUpdate
  useEffect(() => {
    if (count > 0) {
      console.log('Component updated...')
    }
  }, [count])

  const incrementCount = () => {
    setCount(prevCount => prevCount + 1)
  }

  return (
    <div className='logger-container'>
      <h2>Lifecycle Logger (Function Component)</h2>
      <p>Count: {count}</p>

      <button onClick={incrementCount} className='secondary-btn'>
        Update
      </button>
    </div>
  )
}

export default LifecycleLoggerFun
