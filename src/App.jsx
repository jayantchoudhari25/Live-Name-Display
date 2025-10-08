import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [name, setName] = useState("")

  function handleChange(event) {
    setName(event.target.value)
  }

  function reset() {
    setName("")
  }

  return (
    <>
      <input
        type="text"
        value={name}
        onChange={handleChange}
        placeholder='Enter your name'
        style={{ padding: "10px", width: "250px" }}

      />
      <h3 style={{ marginTop: "20px", color: "green" }}>
        {name ? `Hello, ${name}!` : "Your name will appear here"}
      </h3>
      <button
        onClick={reset}
        style={{ width: "100px", padding: "15px" }}>Reset

      </button>
    </>
  )
}

export default App
