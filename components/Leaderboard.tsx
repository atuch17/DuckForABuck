import React, { useState, useMemo } from 'react';
import { SearchIcon } from './SearchIcon';

interface LeaderboardProps {
  donors: { [key: string]: number };
  latestDonor: { name: string; amount: number } | null;
}

const rankEmojis = ["🥇", "🥈", "🥉"];

export const Leaderboard: React.FC<LeaderboardProps> = ({ donors, latestDonor }) => {
  const [searchQuery, setSearchQuery] = useState('');
  // Use a union type to hold the result object, a 'not found' string, or null
  const [searchResult, setSearchResult] = useState<{ name: string; rank: number; amount: number } | string | null>(null);

  const sortedDonors = useMemo(() => 
    Object.entries(donors).sort(([, amountA], [, amountB]) => amountB - amountA),
    [donors]
  );
  
  const topDonors = sortedDonors.slice(0, 3);
  
  const latestDonorRank = useMemo(() => 
    latestDonor ? sortedDonors.findIndex(([name]) => name === latestDonor.name) + 1 : null,
    [sortedDonors, latestDonor]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      setSearchResult(null);
      return;
    }

    const foundIndex = sortedDonors.findIndex(([name]) => name.toLowerCase() === query.toLowerCase());

    if (foundIndex !== -1) {
      const [name, amount] = sortedDonors[foundIndex];
      setSearchResult({ name, rank: foundIndex + 1, amount });
    } else {
      setSearchResult('No encontrado');
    }
  };

  return (
    <div className="w-full lg:w-80 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-cyan-800 text-center">Ranking de Donadores</h2>
      
      {/* Search Section */}
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar donante..."
          className="w-full pl-4 pr-10 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-cyan-500 outline-none transition"
        />
        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-cyan-600 transition">
          <SearchIcon />
        </button>
      </form>

      {/* Search Result */}
      {searchResult && (
        <div className="text-center p-3 bg-cyan-50 rounded-lg">
          {typeof searchResult === 'string' ? (
            <p className="text-slate-600">{searchResult}</p>
          ) : (
            <p className="font-semibold text-cyan-800">
              <span className="font-bold">#{searchResult.rank} {searchResult.name}</span> - ${searchResult.amount}
            </p>
          )}
        </div>
      )}

      {/* Top 3 List */}
      {topDonors.length > 0 ? (
        <ul className="space-y-3">
          {topDonors.map(([name, amount], index) => (
            <li key={name} className="flex items-center bg-cyan-50 p-3 rounded-lg shadow-sm">
              <span className="text-2xl font-bold text-cyan-700 w-10">{rankEmojis[index]}</span>
              <p className="flex-1 font-bold text-cyan-900 truncate">{name}</p>
              <span className="text-lg font-bold text-cyan-800 bg-white px-3 py-1 rounded-full">
                ${amount}
              </span>
            </li>
          ))}
        </ul>
      ) : (
         <p className="text-slate-500 text-center py-4">¡Sé el primero en donar para aparecer aquí!</p>
      )}

      {/* Latest Donor Section */}
      {latestDonor && (
        <>
          <hr className="border-slate-200" />
          <div>
            <h3 className="text-lg font-bold text-cyan-800 text-center mb-2">Última Donación</h3>
            <div className="flex items-center bg-yellow-50 p-3 rounded-lg shadow-sm">
               <span className="text-xl font-bold text-yellow-700 w-10">#{latestDonorRank}</span>
               <p className="flex-1 font-bold text-yellow-900 truncate">{latestDonor.name}</p>
               <span className="text-lg font-bold text-yellow-800 bg-white px-3 py-1 rounded-full">
                +${latestDonor.amount}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};