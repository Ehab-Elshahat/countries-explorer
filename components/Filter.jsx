/** @format */

import React from "react";

function Filter({ region, setRegion }) {
  return (
    <select
      className="block w-[90vw] sm:w-48 text-sm font-semibold  max-w-xs p-3 border-0 outline-none rounded shadow bg-white dark:bg-blue-900 dark:text-white "
      value={region}
      onChange={(e) => {
        setRegion(e.target.value);
      }}
    >
      <option value="">Filter by Region</option>
      <option value="africa">Africa</option>
      <option value="americas">America</option>
      <option value="asia">Asia</option>
      <option value="europe">Europe</option>
      <option value="oceania">Oceania</option>
    </select>
  );
}

export default Filter;
