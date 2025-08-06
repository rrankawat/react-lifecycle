import { useState } from 'react'

import LifecycleLoggerFun from './components/LifecycleLoggerFun'

const App = () => {
  const [showLogger, setShowLogger] = useState(false)

  return (
    <div className='container'>
      <h2>React Lifecycle Playground</h2>

      {/* Toggle Lifecycle Logger */}
      <button
        className='primary-btn'
        onClick={() => setShowLogger(!showLogger)}
      >
        {showLogger ? 'Unmount Logger' : 'Mount Logger'}
      </button>

      {showLogger && <LifecycleLoggerFun />}
    </div>
  )
}

export default App
