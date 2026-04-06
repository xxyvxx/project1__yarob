import FilmCard from "./FilmCard";

function FilmList({ films, onDelete, onUpdateRating }) {
    if (films.length === 0) {
        return <p>Фильмов нет</p>
    }

    return (
        <div className="cards__cont">
            {films.map(film => {
                return (
                    <FilmCard
                        key={film.id}
                        id={film.id}
                        name={film.name}
                        pic={film.pic}
                        description={film.description}
                        rating={film.rating}
                        onDelete={onDelete}
                        onUpdateRating={onUpdateRating} 
                    />
                )
            })}
        </div>
    )
}

export default FilmList;