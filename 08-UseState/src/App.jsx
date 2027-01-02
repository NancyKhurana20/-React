import React from 'react'
import { useState } from 'react';

const App = () => {
  
  const [a,SetA]=useState(10)
  const [users , SetUsers]=useState([10,20,30])
  const [num, SetNum]=useState(0)

  function ChangeA(){
    SetA(130)
    SetUsers([30,40,50])
  }

  function IncreaseNum(){
    SetNum(num+1)
  }
  function DecreaseNum(){
    SetNum(num-1)
  }
  function JumpNum(){
    SetNum(num+5)
  }
  return (
    <div>
      <h1>Value of a is {a} <br /> Value of users is {users}</h1>
      <button onClick={ChangeA}>Change</button>

      <br /><br />
      <h1>{num}</h1> <br />
      <button onClick={IncreaseNum}>Increase</button> <br />
      <button onClick={DecreaseNum}>Decrease</button> <br />
      <button onClick={JumpNum}>Jump by 5</button>
    </div>
  )
}

export default App
