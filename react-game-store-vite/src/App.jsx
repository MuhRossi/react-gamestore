import { useEffect, useState } from "react";

export default function App() {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [showFilter, setShowFilter] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch API
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/games")
      .then((res) => res.json())
      .then((data) => {
        setGames(data);
        setFilteredGames(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter logic
  useEffect(() => {
    let result = [...games];

    if (search) {
      result = result.filter((g) =>
        g.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (genre !== "all") {
      result = result.filter((g) => g.genre === genre);
    }

    if (minPrice) {
      result = result.filter((g) => Number(g.price) >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter((g) => Number(g.price) <= Number(maxPrice));
    }

    setFilteredGames(result);
  }, [search, genre, minPrice, maxPrice, games]);

  const genres = ["all", ...new Set(games.map((g) => g.genre))];

  const handleReset = () => {
    setSearch("");
    setGenre("all");
    setMinPrice("");
    setMaxPrice("");
    setFilteredGames(games);
    setShowFilter(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-zinc-900">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-700 to-zinc-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <h1 className="text-4xl font-bold text-center mb-10 flex items-center justify-center gap-3">
          <span>
            <a href="app.jsx">Game Store</a>
          </span>
        </h1>

        {/* SEARCH BAR */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="Search game title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 rounded bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={() => setShowFilter(!showFilter)}
            className="bg-blue-600 hover:bg-blue-700 px-5 rounded transition"
          >
            {showFilter ? "Hide Filter ▲" : "Show Filter ▼"}
          </button>

          <button
            onClick={handleReset}
            className="bg-zinc-600 hover:bg-zinc-700 px-5 rounded transition"
          >
            Reset
          </button>
        </div>

        {/* FILTER PANEL */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            showFilter ? "max-h-40 mb-6" : "max-h-0"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-zinc-800 p-4 rounded-xl">
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="px-4 py-2 rounded bg-zinc-700"
            >
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g.toUpperCase()}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="px-4 py-2 rounded bg-zinc-700"
            />

            <input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="px-4 py-2 rounded bg-zinc-700"
            />
          </div>
        </div>

        {/* GAME LIST */}
        {filteredGames.length === 0 ? (
          <p className="text-zinc-400 text-center mt-10">
            Game tidak ditemukan
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredGames.map((game) => (
              <div
                key={game.id}
                className="bg-zinc-800 rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden"
              >
                {/* IMAGE PLACEHOLDER */}
                <div className="bg-zinc-800 p-4 rounded-xl shadow">
                  <img
                    src={
                        game.image
                        ? `http://127.0.0.1:8000/storage/${game.image}`
                        : "/placeholder.jpg"
                    }
                    onError={(e) => {
                      e.target.src = "/placeholder.jpg";
                    }}
                    alt={game.title}
                    className="w-full h-full object-cover rounded-lg mb-3"
                  />

                  {/* CONTENT */}
                  <div className="p-4">
                    <h2 className="text-lg font-semibold">{game.title}</h2>

                    <span className="inline-block mt-2 px-3 py-1 text-sm bg-blue-600/20 text-blue-400 rounded">
                      {game.genre}
                    </span>

                    <p className="mt-3 text-green-400 font-bold">
                      Rp {Number(game.price).toLocaleString("id-ID")}
                    </p>

                    <button className="mt-4 w-full bg-green-600 hover:bg-green-700 py-2 rounded">
                      Buy Game
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
