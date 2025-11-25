/** @format */

import { IoIosArrowRoundBack } from "react-icons/io";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";

export default async function CountryPage({ params }) {
  const { code } = await params;

  const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
  const data = await res.json();
  const country = data[0];

  return (
    <main className=" min-h-screen bg-gray-50 dark:bg-blue-950">
      {/* Navbar */}
      <Navbar />
      <div className="px-4 sm:px-20 py-4">
        <Link
          href={"/"}
          className="shadow-lg font-semibold text-sm bg-gray-50 dark:bg-blue-900 rounded mt-2 inline-flex items-center gap-2 px-4 py-1"
        >
          <IoIosArrowRoundBack />
          <span>Back</span>
        </Link>
        <div className="min-h-screen rounded p-4 md:p-8 flex justify-center items-center">
          <div className="max-w-4xl w-full flex md:p-10 gap-6 flex-col md:flex-row">
            {/* Flag  */}
            <div className="  md:me-6">
              <Image
                width={"100"}
                height={"100"}
                src={country.flags.svg}
                alt={country.name.common}
                className=" w-90  object-cover rounded-lg shadow"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col md:flex-row  md:gap-6 text-gray-800 dark:text-gray-200">
              <div>
                <h1 className="text-4xl pl-5 font-bold text-gray-900 dark:text-white">
                  {country.name.common}
                </h1>
                <div className=" p-5 rounded-xl shadow">
                  <p>
                    <span className="font-semibold">Capital:</span>{" "}
                    {country.capital?.[0]}
                  </p>
                  <p>
                    <span className="font-semibold">Region:</span>{" "}
                    {country.region}
                  </p>
                  <p>
                    <span className="font-semibold">Subregion:</span>{" "}
                    {country.subregion}
                  </p>
                  <p>
                    <span className="font-semibold">Population:</span>{" "}
                    {country.population.toLocaleString()}
                  </p>
                  <p>
                    <span className="font-semibold">Area:</span>{" "}
                    {country.area.toLocaleString()} km²
                  </p>
                </div>
              </div>

              <div className="mt-2 md:mt-10">
                <div className=" p-5 rounded-xl shadow">
                  <h2 className="text-xl font-semibold mb-2">Languages</h2>
                  <p>{Object.values(country.languages || {}).join(", ")}</p>
                  <h2 className="text-xl font-semibold mb-2">Currencies</h2>
                  <p>
                    {Object.values(country.currencies || {})
                      .map((cu) => cu.name + " (" + cu.symbol + ")")
                      .join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
