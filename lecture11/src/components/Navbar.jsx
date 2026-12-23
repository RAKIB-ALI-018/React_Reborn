import React, { useState } from 'react';

const links = ['Home', 'Products', 'About', 'Contact'];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <h2 className="text-2xl font-bold tracking-tight">
          My<span className="text-amber-400">Store</span>
        </h2>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? '✕' : '☰'}
        </button>

        <ul
          className={`${open ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-0 w-full md:w-auto flex-col md:flex-row gap-2 bg-slate-900 p-4 md:p-0`}
        >
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="block px-4 py-2 rounded-full text-slate-300 hover:bg-amber-400 hover:text-slate-900 transition"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;