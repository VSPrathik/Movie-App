import Registration from './Reg'
import './App.css'
import Reg from './Reg'
import { Routes, Route } from 'react-router-dom'
import List from './List'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Reg />} />
        <Route path="/list" element={<List />} />
      </Routes>
    </>
  )
}

export default App