import { useState } from "react";

export default function GameForm({ selectedGame, onSuccess }) {
  const [title, setTitle] = useState(selectedGame?.title ?? "");
  const [genre, setGenre] = useState(selectedGame?.genre ?? "");
  const [price, setPrice] = useState(selectedGame?.price ?? "");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { title, genre, price };

    const url = selectedGame
      ? `http://127.0.0.1:8000/api/games/${selectedGame.id}`
      : `http://127.0.0.1:8000/api/games`;

    const method = selectedGame ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h2>{selectedGame ? "Edit Game" : "Add Game"}</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <input value={genre} onChange={(e) => setGenre(e.target.value)} />
      <input value={price} onChange={(e) => setPrice(e.target.value)} />

      <button>Save</button>
    </form>
  );
}
