import React from 'react'
import ThemeToggle from './ThemeToggle';

function Navbar() {
  return (
    <div className="flex items-center justify-between shadow px-4 sm:px-20 py-4 bg-gray-50 dark:bg-blue-900 text-gray-950 dark:text-white">
      <h3 className="text-xl font-semibold"> where in the world?</h3>
      <ThemeToggle />
    </div>
  );
}

export default Navbar