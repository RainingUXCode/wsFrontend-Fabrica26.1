"use client";

import { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";

type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
};

export default function Main() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  async function getData(page: number) {
    const response = await fetch(
      `https://rickandmortyapi.com/api/character?page=${page}`
    );
    const data = await response.json();
    setTotalPages(data.info.pages);
    return data.results;
  }

  useEffect(() => {
    async function loadCharacters() {
      const result = await getData(currentPage);
      setCharacters(result);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    loadCharacters();
  }, [currentPage]);

  const filteredCharacters = characters.filter((char) => {
    const matchesName = char.name.toLowerCase().includes(search.toLowerCase());
    const matchesSpecies =
      selectedSpecies === "" || char.species === selectedSpecies;
    const matchesStatus =
      selectedStatus === "" || char.status === selectedStatus;
    return matchesName && matchesSpecies && matchesStatus;
  });

  return (
    <main className="min-h-screen bg-[#010201] pb-20">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-[#0a0a0a] p-8 rounded-xl border border-[#1a1a1a] shadow-2xl">
          <div className="flex items-center gap-3 mb-8 text-white">
            <div className="bg-[#1a1a1a] p-2.5 rounded-lg border border-[#333]">
              <svg
                className="w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Search Filters
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div className="flex flex-col gap-2.5">
              <label className="text-gray-400 text-xs uppercase font-bold tracking-widest ml-1">
                Character Name
              </label>
              <input
                type="text"
                placeholder="Search a name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-[#111] border border-[#222] p-4 rounded-lg text-white outline-none focus:border-[#B3FFB8] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-gray-400 text-xs uppercase font-bold tracking-widest ml-1">
                Species
              </label>
              <select
                value={selectedSpecies}
                onChange={(e) => setSelectedSpecies(e.target.value)}
                className="bg-[#111] border border-[#222] p-4 rounded-lg text-white outline-none cursor-pointer focus:border-[#B3FFB8]"
              >
                <option value="">All</option>
                <option value="Human">Human</option>
                <option value="Alien">Alien</option>
                <option value="Humanoid">Humanoid</option>
                <option value="Poopbutthole">Poopbutthole</option>
                <option value="Mythological Creature">
                  Mythological Creature
                </option>
                <option value="Animal">Animal</option>
                <option value="Robot">Robot</option>
                <option value="Cronenberg">Cronenberg</option>
                <option value="Disease">Disease</option>
                <option value="Unknown">Unknown</option>
              </select>
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-gray-400 text-xs uppercase font-bold tracking-widest ml-1">
                Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-[#111] border border-[#222] p-4 rounded-lg text-white outline-none cursor-pointer focus:border-[#B3FFB8]"
              >
                <option value="">All</option>
                <option value="Alive">Alive</option>
                <option value="Dead">Dead</option>
                <option value="unknown">Unknown</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {filteredCharacters.map((character) => (
            <div
              key={character.id}
              className="bg-[#ebf0f5] rounded-sm overflow-hidden flex flex-col shadow-lg border border-gray-400 relative transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <div className="absolute top-1 left-1 bg-[#fff] text-black text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase z-10 flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    character.status === "Alive"
                      ? "bg-green-600"
                      : character.status === "Dead"
                      ? "bg-red-600"
                      : "bg-gray-600"
                  }`}
                ></span>
                {character.status}
              </div>
              <img
                src={character.image}
                alt={character.name}
                className="w-full aspect-square object-cover"
              />
              <div className="bg-white p-3 text-center border-t min-h-[80px] flex flex-col justify-center">
                <h3 className="text-sm font-black text-gray-800 uppercase line-clamp-1">
                  {character.name}
                </h3>
                <span className="text-[11px] font-bold text-gray-500 uppercase">
                  {character.species}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#222] transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[#B3FFB8] font-bold text-xl">
              {currentPage}
            </span>
            <span className="text-gray-500 text-lg">/</span>
            <span className="text-gray-400 text-lg">{totalPages}</span>
          </div>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="p-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#222] transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
      <Footer />
    </main>
  );
}
