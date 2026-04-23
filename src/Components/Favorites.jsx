function Favorites({ favorites, onRemoveFromFavorites }) {
    
    if (favorites.length === 0) {
        return (
            <div>
                <p>У вас пока нет избранных новостей</p>
                <p>Добавьте новости на главной странице!</p>
            </div>
        )
    }

    return (
        <div className="cards__cont">
            {favorites.map((article, index) => (
                <div key={index} className="card__cont">
                    <h2 className="card__title">{article.title}</h2>
                    
                    <img 
                        src={article.urlToImage} 
                        className="card__pic" 
                        alt={article.title}
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'
                        }}
                    />
                    
                    <div className="news__info">
                        <span className="news__source">{article.source.name}</span>
                        <span className="news__date">{new Date(article.publishedAt).toLocaleDateString('ru-RU')}</span>
                    </div>
                    
                    <p className="card__desc">{article.description || 'Описание отсутствует'}</p>

                    <div className="card__cont-button">
                        <a 
                            href={article.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="read-btn"
                        >
                            Читать далее
                        </a>

                        <button
                            className="delete-btn"
                            onClick={() => onRemoveFromFavorites(article.url)}
                        >
                            Удалить из избранного
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Favorites