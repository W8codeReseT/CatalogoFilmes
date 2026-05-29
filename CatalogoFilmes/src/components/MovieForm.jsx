import { useState } from "react";

const MovieForm = ({ handleSubmit }) => {
  const [tittle, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [year, setYear] = useState("");
  const [rating, SetRating] = useState("");
  const [image, setImage] = useState("");
  const [description, setDrescription] = useState("");

  const submitForm = (e) => {
    e.preventDefault();

    const movie = {
      title: tittle,
      category,
      year,
      rating,
      image,
      description,
    };
    handleSubmit(movie);
  };

  return (
    <div>
      <form onSubmit={submitForm}>
        <h2>Cadastro de Filme</h2>
        <label>
          <span>Título</span>
          <input
            type="text"
            value={tittle || ""}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label>
          <span>Categoria</span>
          <input
            type="text"
            value={category || ""}
            onChange={(e) => setCategory(e.target.value)}
          />
        </label>
        <label>
          <span>Ano</span>
          <input
            type="number"
            value={year || ""}
            onChange={(e) => setYear(e.target.value)}
          />
        </label>
        <label>
          <span>Nota</span>
          <input
            type="number"
            value={rating || ""}
            onChange={(e) => SetRating(e.target.value)}
          />
        </label>

        <label>
          <span>URL DA IMAGEM</span>
          <input
            type="text"
            value={image || ""}
            onChange={(e) => setImage(e.target.value)}
          />
        </label>
        <label>
          <span>Sinopse</span>
          <textarea
            value={description || ""}
            onChange={(e) => setDrescription(e.target.value)}
          />
        </label>
        <button type="submit">cadastrar</button>
      </form>
    </div>
  );
};

export default MovieForm;