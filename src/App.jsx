import { useState } from 'react'
import './App.css'
import { films as listFilm } from './data/films'
import FilmList from './Components/FilmList'

function App() {
  const [films, setFilms] = useState(listFilm)

  const [form, setForm] = useState({
    name: "",
    pic: "",
    description: "",
    rating: ""
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm({
      ...form,
      [name]: value
    })
  }

  const handleAddFilm = () => {
    if (form.name === "" || form.pic === "" || form.description === "" || form.rating === "") {
      alert("Заполните все поля!")
      return
    }

    const newFilm = {
      id: films.length + 1,
      name: form.name,
      pic: form.pic,
      description: form.description,
      rating: Number(form.rating)
    }

    setFilms([newFilm, ...films])

    setForm({
      name: "",
      pic: "",
      description: "",
      rating: ""
    })
  }

  const handleDeleteFilm = (id) => {
    const updatedFilms = films.filter(function (film) {
      if (film.id !== id) {
        return true
      } else {
        return false
      }
    })
    setFilms(updatedFilms)
  }

  const handleUpdateRating = (id, newRating) => {
    const updatedFilms = films.map(film => {
      if (film.id === id) {
        return { ...film, rating: newRating }
      }
      return film
    })

    setFilms(updatedFilms)
  }

  return (
    <div>
      <h1>FILM</h1>

      <div className="form-container">
        <h2>Добавить фильм</h2>

        <input
          type="text"
          name="name"
          placeholder="Название фильма"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="pic"
          placeholder="Ссылка на картинку"
          value={form.pic}
          onChange={handleChange}
        />

        <input
          type="text"
          name="description"
          placeholder="Описание"
          value={form.description}
          onChange={handleChange}
        />

        <input
          type="number"
          name="rating"
          placeholder="Рейтинг (1-5)"
          min="1"
          max="5"
          value={form.rating}
          onChange={handleChange}
        />

        <button onClick={handleAddFilm}>
          Добавить фильм
        </button>
      </div>

      <FilmList
        films={films}
        onDelete={handleDeleteFilm}
        onUpdateRating={handleUpdateRating}
      />
    </div>
  )
}

export default App