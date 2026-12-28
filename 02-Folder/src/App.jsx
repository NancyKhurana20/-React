import React from 'react'
import Card from './components/Card'
const App = () => {
  // const user='Nancy'
  return (
    <div>
      {/* <h1>Hello i m {user}</h1> */}
      {/* to print variables use curly brackets write inside curly brackets */}
      {/* <div className='card'>
        <h1>Nancy Khurana</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, itaque.</p>
      </div> */}
      {/* {Card()} */}
      <Card /> 
      
      {/* this will automatically import card function from the card.jsx  */}
    </div>
  )
}

export default App
