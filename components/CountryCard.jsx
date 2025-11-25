import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

function CountryCard({ countries }) {
  return (
    <>
      {countries.map((c) => (
        <Link
       
          key={c.cca3}
          href={`/country/${c.cca3}`}
      
          className="bg-white dark:bg-blue-900 p-4 rounded shadow"
        >
          <Image
            src={c.flags.svg}
            alt={c.name.common}
            className="w-full h-32 object-cover rounded"
            width={500}
            height={500}
          />
          <h2 className="mt-3 text-lg font-bold">{c.name.common}</h2>
          <p>Population: {c.population.toLocaleString()}</p>
          <p>Region: {c.region}</p>
          <p>Capital: {c.capital?.[0] ?? "N/A"}</p>
        </Link>
      ))}
    </>
  );
}

export default CountryCard