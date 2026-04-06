import "../styles/style.css"

function FilmCard ({name, description, pic, rating}){
    return(
        <div className="card__cont">
            <h2 className="card__title">{name} </h2>
            <img src={pic} className="card__pic"></img>
            <p className="card__desc">{description}</p>
            <div className="card__rating">
                {'★'.repeat(rating)}
                {'☆'.repeat(5 - rating)}
                <span className="rating-number">({rating}/5)</span>
            </div>
        </div>
    )
}

export default FilmCard;