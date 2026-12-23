import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const Github = () => {
  return (
    <div className='flex gap-20  justify-center items-center w-full h-[92vh]'>
        <Link to='project1'>Project01</Link>
        <Link to='project2'>Project02</Link>
        <Link to='project3'>Project03</Link>

        <Outlet />
      
    </div>
  );
}

export default Github;
