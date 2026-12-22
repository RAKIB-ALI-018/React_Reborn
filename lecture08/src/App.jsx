import React from 'react';
import { Routes, Route } from 'react-router';
import Home from './Pages/Home';
import About from './Pages/About';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
      </Routes>
    </div>
  );
}

export default App;
