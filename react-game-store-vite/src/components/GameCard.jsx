export default function GameCard({ game, onEdit, onDelete }) {
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      `Yakin ingin menghapus game "${game.title}"?`
    );

    if (!confirmDelete) return;

    await fetch(`http://127.0.0.1:8000/api/games/${game.id}`, {
      method: "DELETE",
    });

    onDelete(); // refresh data
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold text-lg">{game.title}</h2>
      <p>Genre: {game.genre}</p>
      <p>Harga: Rp {game.price}</p>

      <div className="flex gap-2 mt-4">
        <button
          onClick={onEdit}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
