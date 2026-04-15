export default App
import { Routes, Route } from "react-router-dom";
import { useState, UseEffect } from 'react'
import './App.css'
import CardsFilme from './componentes/CardsFilme'
import Home from "./pages/Home";
import Detalhes from "./pages/Detalhes";
 
function App() {
 
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/detalhes" element={<Detalhes/>}/>
      </Routes>
    </div>
  )
}