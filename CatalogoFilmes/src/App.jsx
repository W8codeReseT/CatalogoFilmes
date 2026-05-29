import { useState, useEffect } from "react"
import MovieForm from "./components/MovieForm"
import MovieList from "./components/MovieList"
import './App.css'

const url = "http://localhost:3000/movies"

function App() {
  const [movies, setmovies] = useState([])

  //Busca dos filmes
  useEffect(() => {
    async function getMovies() {
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      setmovies(data);
    }
    getMovies();
  }, []);

  //cadastro filmes
  const createMovie = async (movie) => {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movie)
    });
    const addedMovie = await response.json();
    setmovies((prevMovies) => [...prevMovies, addedMovie]);
  };

  return (
    <div className="App">
      <h1>Catálogo de Filmes</h1>
      <MovieForm handleSubmit={createMovie} />
      <MovieList movies={movies} />
    </div>
  );
}

export default App

