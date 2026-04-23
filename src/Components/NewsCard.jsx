import "../styles/style.css"

function NewsCard({ title, description, image, url, source, publishedAt, onAddToFavorites, article }) {
    
    // Форматируем дату
    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('ru-RU')
    }

    // Обрезаем описание
    const shortDescription = description && description.length > 150 
        ? description.substring(0, 150) + '...' 
        : description

    return (
        <div className="card__cont">
            <h2 className="card__title">{title}</h2>
            
            <img 
                src={image} 
                className="card__pic" 
                alt={title}
                onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'
                }}
            />
            
            <div className="news__info">
                <span className="news__source">{source}</span>
                <span className="news__date">{formatDate(publishedAt)}</span>
            </div>
            
            <p className="card__desc">{shortDescription || 'Описание отсутствует'}</p>

            <div className="card__cont-button">
                <a 
                    href={url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="read-btn"
                >
                    Читать далее
                </a>

                <button
                    className="favorite-btn"
                    onClick={() => onAddToFavorites(article)}
                >
                    В избранное
                </button>
            </div>
        </div>
    )
}

export default NewsCard