import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Amelioration from './amelioration'
import Clicker from './Clicker'
import Dialogues from './Dialogues'

function App() {
  const [count, setCount] = useState(0)

  function onEnd() {

  }

  return (
    <>
      <Dialogues onEnd={onEnd}/>
    </>
  )
}

export default App
