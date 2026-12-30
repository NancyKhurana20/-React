import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Nancy' age={21} />
      <Card user='Tanmay' age={21} />
    </div>
  )
}

export default App
