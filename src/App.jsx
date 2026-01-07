import { Routes, BrowserRouter, Route } from 'react-router-dom'
import User from './pages/User.jsx'
import Admin from './pages/Admin.jsx'
import './App.css'

function App() {
  let patients = [{id:1, paciente:"d", turno:"4322", area:"DSAS"}];

  function addTurn(paciente,turno,area){
    patients.push({id:patients.length+1, paciente:paciente, turno:turno, area:area});

  }

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<User patients={patients} />} />
      <Route path="/admin" element={<Admin/>} />
    </Routes>
    </BrowserRouter>

  )
}

export default App
