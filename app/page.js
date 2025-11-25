/** @format */

"use client";
import CountryCard from "@/components/CountryCard";
import Filter from "@/components/Filter";
import Loading from "@/components/Loading";
import Navbar from "@/components/Navbar";
import Search from "@/components/Search";
import { useEffect, useState } from "react";


export default function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(true);

 console.log(countries);

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,cca3"
    )
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })

      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // filter
  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(search.toLowerCase());
   const matchesRegion =
     region === "" || country.region.toLowerCase() === region.toLowerCase();
    return matchesSearch && matchesRegion;
  });



  return (
    <main className=" min-h-screen bg-gray-50 dark:bg-blue-950">
      {/* Navbar */}
      <Navbar />
      {/* Search & Filter */}
      <div className="flex sm:flex-row flex-col gap-7 items-center justify-between px-4 sm:px-20  my-10 ">
        <Search search={search} setSearch={setSearch} />
        <Filter region={region} setRegion={setRegion} />
      </div>
      {/* List of countries */}
      {loading ? (
        <div className="flex mt-40 items-center justify-center">
          <Loading />
        </div>
      ) : (
        <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCountries.length > 0 ? (
            <CountryCard countries={filteredCountries} />
          ) : (
            <h3 className="text-center text-xl font-bold  text-gray-950 dark:text-white">
              No Country With This Name
            </h3>
          )}
          <CountryCard countries={filteredCountries} />
        </div>
      )}
    </main>
  );
}

// Create list of country
