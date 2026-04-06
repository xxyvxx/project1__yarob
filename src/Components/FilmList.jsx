import FilmCard from "./FilmCard";

function FilmList({ films }) {
    if (films.length === 0) {
        return <p>Фильмов нет</p>
    }

    return (
        <div className="cards__cont">
            {films.map(film => {
                return (
                    <FilmCard
                        key={film.id}
                        name={film.name}
                        pic={film.pic}
                        description={film.description}
                        rating={film.rating}
                    />
                )
            })}
        </div>
    )
}

export default FilmList;