import { useState } from "react";

function MovieForm({ addMovie }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !rating || !image) return;

    addMovie({
      id: Date.now(),
      title,
      rating,
      image,
    });

    setTitle("");
    setRating("");
    setImage("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Movie Name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        step="0.1"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      <input
        type="text"
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button>Add Movie</button>
    </form>
  );
}

export default MovieForm;
