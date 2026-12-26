import React from 'react';
import { CircleUserRound, Gamepad2, Search } from 'lucide-react';
import { NavLink } from 'react-router';

const Navbar = () => {
    const linkClass = ({ isActive }) =>
        isActive
            ? 'text-blue-500 underline underline-offset-8 decoration-2'
            : 'text-gray-400 hover:text-white';

    return (
        <div className="sticky top-0 z-50 w-full flex justify-around py-3 items-center border-b border-b-white bg-black">
            <div className='flex gap-2 items-center'>
                <Gamepad2 size={28} className="text-blue-500" />
                <h1 className='font-bold text-2xl'>GameList</h1>
            </div>
            <div className='flex gap-10'>
                <NavLink to='/' className={linkClass}>Home</NavLink>
                <NavLink to='/games' className={linkClass}>Games</NavLink>
                <NavLink to='/favorite' className={linkClass}>Favorites</NavLink>
            </div>
            <div className='w-1/3 flex items-center gap-3'>
                <label className="flex h-10 w-full max-w-md items-center gap-3 rounded-lg bg-zinc-900 px-3.5 text-gray-400 focus-within:ring-2 focus-within:ring-blue-500">
                    <Search size={16} />
                    <input
                        type="search"
                        placeholder="Search games..."
                        aria-label="Search games"
                        className="min-w-0 flex-1 bg-transparent text-white outline-none"
                    />
                </label>
                <CircleUserRound size={28} />
            </div>
        </div>
    );
}

export default Navbar;