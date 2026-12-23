import React from 'react';
import { Routes, Route, Link, } from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Github from './pages/Github';
import Project1 from './pages/Project1';
import Project2 from './pages/Project2';
import Project3 from './pages/Project3';

const App = () => {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/github' element={<Github />} >
           <Route path='project1' element={<Project1 />} />
           <Route path='project2' element={<Project2 />} />
           <Route path='project3' element={<Project3 />} />
      </Route>
    </Routes>
         
    </div >
  );
}

export default App;
