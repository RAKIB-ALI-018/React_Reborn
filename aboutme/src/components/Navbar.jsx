import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    
    <div className='w-full h-[8vh] bg-gray-500 flex justify-center items-center gap-32'>
        <h1 className='font-semibold text-3xl'>about<span className='text-amber-700'>ME</span></h1>
        <div className='flex gap-5'>
            <Link to='/' className='font-bold'>Home</Link>
            <Link to='/about' className='font-bold'>About</Link>
            <Link to='/contact' className='font-bold'>Contact</Link>
            <Link to='/github' className='font-bold'>Github</Link>
        </div>

        <a href="https://github.com/RAKIB-ALI-018" className='bg-amber-600 px-2 py-2 rounded-2xl font-semibold hover:text-amber-600 hover:bg-white'>Explore My GitHub</a>


      
    </div>
  );
}

export default Navbar;
