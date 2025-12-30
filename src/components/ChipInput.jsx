import React, { useState } from 'react'
import "../index.css"

const ChipInput = () => {
  const [inputText, setInputText] = useState("")
  const [chips, setChips] = useState([])

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputText.trim() !== "") {
      setChips(prev => [...prev, inputText.trim()])
      setInputText("")
    }
  }

  const handleDeleteChip = (index) => {
    setChips(chips.filter((_, i) => i !== index))
  }

  return (
    <div className="container">
      <h1>Chips Input</h1>

      <input
        type="text"
        placeholder="Type a chip and press Enter"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={handleKeyDown}
        className="chip-input"
      />

      <div className="chip-wrapper">
        {chips.map((chip, index) => (
          <div className="chip" key={index}>
            <span>{chip}</span>
            <button onClick={() => handleDeleteChip(index)}>✕</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ChipInput
