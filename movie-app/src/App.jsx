import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [movies, setMovies] = useState([
    {
      id: uuidv4(),
      title: "Inception",
      description: "Un film de science-fiction de Christopher Nolan.",
      posterURL: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg",
      rating: 9,
    },
    {
      id: uuidv4(),
      title: "Interstellar",
      description: "Voyage au-delà des étoiles.",
      posterURL: "https://th.bing.com/th/id/R.ba26a3fc831a0bb87736889e02172657?rik=uXyAdlOkXmrwnw&pid=ImgRaw&r=0",
      rating: 8,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  const addMovie = () => {
    setMovies([...movies, { ...newMovie, id: uuidv4() }]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: "" });
  };

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      m.rating >= ratingFilter
  );

  return (
    <div className="App">
      <h1>🎬 Ma Liste de Films</h1>

      <Filter setTitleFilter={setTitleFilter} setRatingFilter={setRatingFilter} />

      <div className="add-movie">
        <h3>Ajouter un film :</h3>
        <input
          type="text"
          placeholder="Titre"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="URL de l'affiche"
          value={newMovie.posterURL}
          onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
        />
        <input
          type="number"
          placeholder="Note"
          value={newMovie.rating}
          onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
        />
        <button onClick={addMovie}>Ajouter</button>
      </div>

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
