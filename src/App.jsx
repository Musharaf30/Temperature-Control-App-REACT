import { useState } from 'react'
import './App.css'

function App() {

  const [temp, setTemp] = useState(0)
  console.log(temp);

  const tempIncrease = () => {
    setTemp(temp + 1)
  }

  const tempDecrease = () => {
    setTemp(temp - 1)
  }

  let value = temp >= 30 ? "danger" : temp >= 16 ? "warning" : "display";
  console.log(value);



  return (
    <>
      <div id="main-container">
        <h2>TEMPERATURE CONTROL APP</h2>
        <div id="container">
          <div id={value}>
            <h3>{temp}<sup>o</sup>C</h3>
          </div>
          <div id="divButton">
            <button onClick={tempIncrease}>+</button>
            <button onClick={tempDecrease}>-</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
