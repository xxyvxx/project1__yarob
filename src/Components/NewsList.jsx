import NewsCard from "./NewsCard"

function NewsList({ news, loading, onAddToFavorites }) {
    if (loading) {
        return <p>Загрузка новостей...</p>
    }

    // Если новостей нет
    if (news.length === 0) {
        return <p>Новостей не найдено</p>
    }

    return (
        <div className="cards__cont">
            {news.map((article, index) => {
                // Пропускаем новости без картинки или заголовка
                if (!article.title || !article.urlToImage) return null
                
                return (
                    <NewsCard
                        key={index} 
                        title={article.title}
                        description={article.description}
                        image={article.urlToImage}
                        url={article.url}
                        source={article.source.name}
                        publishedAt={article.publishedAt}
                        onAddToFavorites={onAddToFavorites}
                        article={article}
                    />
                )
            })}
        </div>
    )
}

export default NewsList