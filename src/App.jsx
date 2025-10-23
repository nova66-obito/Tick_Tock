import { useState } from 'react'
import './App.css'
import TickTock from './count/TickTock';
// import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
   <>
    <BrowserRouter>
         <Routes>
           <Route path="/" element={<TickTock />} />
         </Routes>
    </BrowserRouter>

   </>
  )
}

export default App
