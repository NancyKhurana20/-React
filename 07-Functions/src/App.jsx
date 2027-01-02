import React from 'react'

const App = () => {
  const btnClicked=()=>{
    console.log("Button is clicked")
  }

  const onChanging=()=>{
    console.log("Changing")
  }
  return (
    <div>
      <h1>Hello , Nancy</h1>

      <button onClick={btnClicked}>change user</button>

      <button onClick={function(){
        console.log("hello")
      }}>change user</button>

      <input type="text" onChange={function(){
        console.log("Input is changing")
      }}  placeholder='Enter Name' />

      {/* <input type="text" placeholder='Enter name' onChange={onChanging()} />  */}
      {/* if  we will directly call like this than even without clicking it will call the function so we cannot write like this */}

      <input type="text" placeholder='enter name' onChange={function(){
        onChanging()
      }} />


    </div>
  )
}

export default App
