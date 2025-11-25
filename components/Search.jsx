import React from 'react'
import { IoIosSearch } from "react-icons/io";

function Search({ search, setSearch }) {
  return (
    <div className=" relative">
      <IoIosSearch className="absolute  top-3 left-2 text-gray-950 dark:text-white text-lg font-bold" />
      <input
        className="bg-white dark:bg-blue-900  py-3 px-8  rounded shadow sm:w-2xs w-[90vw] focus:outline-0 text-gray-950 dark:text-white  text-sm "
        type="search"
        placeholder="Search for a country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default Search