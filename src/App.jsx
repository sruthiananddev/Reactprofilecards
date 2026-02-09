import { useState } from 'react'

import './App.css'
import ProfileCard from './components/profilecard'

function App() {
  const [count, setCount] = useState(0)

  return (
  
  <div className="container">
     <ProfileCard/>
    </div>
  
  )
}

export default App
