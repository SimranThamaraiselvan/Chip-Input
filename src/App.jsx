import React from 'react'
import ChipInput from "./components/ChipInput"
// import  './index.css'

const App = () => {
  return (
    <div>
     <ChipInput/>
    </div>
  )
}

export default App





































// import React, { useState } from "react";
// import './index.css'
// function App() {
  
//   const[chips, setChips] =  useState([]);
//   const[inputVal,setInputVal] = useState('')
//   const handleInput = (e)=>{
//     setInputVal(e.target.value);
//   }
//   return (
//      <div className='main-container'>
//       <h2>Chips Input</h2>
//       <input
//         type="text" 
//         placeholder="Type a chip and press tag"
//         className="input"
//         onChange={handleInput}
//       />
//     </div>
//   );
// }

// export default App;