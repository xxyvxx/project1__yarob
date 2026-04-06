import "../styles/style.css"

function FilmCard({ id, name, description, pic, rating, onDelete, onUpdateRating }) {

    const handleDelete = () => {
        onDelete(id)
    }

    const handleChangeRating = () => {

        const newRating = prompt(
            `Введите оценку для фильма "${name}" (от 1 до 5):`,
            rating
        )

        if (newRating !== null) {
            const ratingNumber = Number(newRating)

            if (ratingNumber >= 1 && ratingNumber <= 5) {
                onUpdateRating(id, ratingNumber)
            } else {
                alert("Ошибка! Оценка должна быть от 1 до 5")
            }
        }
    }

    return (
        <div className="card__cont">
            <h2 className="card__title">{name}</h2>
            <img src={pic} className="card__pic" alt={name}></img>
            <p className="card__desc">{description}</p>
            <div className="card__rating">
                {'★'.repeat(rating)}
                {'☆'.repeat(5 - rating)}
                <span className="rating-number">({rating}/5)</span>
            </div>

            <div className="card__cont-button">
                <button
                    className="delete-edit "
                    onClick={handleChangeRating}
                >
                    Изменить оценку
                </button>

                <button
                    className="delete-btn "
                    onClick={handleDelete}
                >
                    Удалить
                </button>
            </div>
        </div>
    )
}

export default FilmCard;