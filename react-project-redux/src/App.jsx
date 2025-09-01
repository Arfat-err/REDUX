import React from "react"
import { useSelector, useDispatch } from "react-redux"
import { increment, decrement, incrementByAmount } from "./features/counter/CounterSlice.jsx"
import { useState } from "react"
import './App.css'

function App() {
  const [amount, setAmount] = useState(0)
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  const handleIncrement = () => {
    dispatch(increment())
  }

  const handleDecrement = () => {
    dispatch(decrement())
  }

  const handleIncrementByAmount = () => {
    dispatch(incrementByAmount(Number(amount) || 0))
    setAmount(0)
  }
  return (
    <>
      <div className="App">
        <h1>React Redux Toolkit</h1>
        <button onClick={handleIncrement}>+</button>
        <span>count : {count}</span>
        <button onClick={handleDecrement}>-</button>
        <input type="number" value={amount} placeholder="Enter Amount" onChange={(e)=>setAmount(e.target.value)} />
        <button onClick={handleIncrementByAmount}>add ammount</button>
      </div>
    </>
  )
}

export default App
