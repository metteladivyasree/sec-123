import { useState } from 'react'

function App() {
  const [input, setInput] = useState("")

  const handleClick = (value) => {
    setInput(input + value)
  }

  const calculate = () => {
    try {
      setInput(eval(input).toString())
    } catch {
      setInput("Error")
    }
  }

  const clear = () => {
    setInput("")
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Calculator</h1>
      <input 
        type="text" 
        value={input} 
        readOnly 
        style={{ width: "200px", fontSize: "20px", textAlign: "right" }}
      />
      <div style={{ marginTop: "10px" }}>
        {["1","2","3","+","4","5","6","-","7","8","9","*","0",".","=","/"].map((btn) =>
          btn === "=" ? (
            <button key={btn} onClick={calculate} style={{ width: "40px", height: "40px", margin: "5px" }}>
              {btn}
            </button>
          ) : (
            <button key={btn} onClick={() => handleClick(btn)} style={{ width: "40px", height: "40px", margin: "5px" }}>
              {btn}
            </button>
          )
        )}
        <button onClick={clear} style={{ width: "90px", height: "40px", margin: "5px" }}>
          Clear
        </button>
      </div>
    </div>
  )
}

export default App

